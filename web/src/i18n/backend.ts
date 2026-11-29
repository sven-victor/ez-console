/**
 * Copyright 2025 Sven Victor
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *     http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */

import type { BackendModule, ReadCallback, i18n } from 'i18next';

export type I18nResource = Record<string, unknown>;

/**
 * One literal `import()` of a language file, or of a module whose default export
 * maps several namespaces (`{ common, inbox }`).
 */
export type I18nResourceLoader = () => Promise<I18nResource | { default: I18nResource }>;

export type I18nNamespace = string | readonly string[];

export type I18nResourceBundleOptions = { silent?: boolean; skipCopy?: boolean };

export interface I18nResourceBackendOptions {
  /** Language used when the requested bundle is missing or fails to load. */
  fallbackLng: string;
}

interface LoadGate {
  promise: Promise<boolean>;
  resolve: (usable: boolean) => void;
}

type OverlayCall =
  | {
      kind: 'bundle';
      resources: Record<string, unknown>;
      deep?: boolean;
      overwrite?: boolean;
      options?: { silent?: boolean; skipCopy?: boolean };
    }
  | {
      kind: 'resource';
      key: string;
      value: string;
      options?: { keySeparator?: string; silent?: boolean };
    }
  | {
      kind: 'resources';
      resources: Record<string, unknown>;
    };

interface ResourceApi {
  addResource: i18n['addResource'];
  addResources: i18n['addResources'];
  addResourceBundle: i18n['addResourceBundle'];
}

interface ResourceGroup {
  namespaces: readonly string[];
  loader: I18nResourceLoader;
  pending?: Promise<Record<string, I18nResource>>;
}

interface LoaderOverlay {
  namespaces: readonly string[];
  loader: I18nResourceLoader;
  deep: boolean;
  overwrite: boolean;
  options?: I18nResourceBundleOptions;
  pending?: Promise<Record<string, I18nResource>>;
}

const RETRIES = 2;

function unwrap(mod: unknown): I18nResource | null {
  if (!mod || typeof mod !== 'object' || Array.isArray(mod)) return null;
  const record = mod as Record<string, unknown>;
  const exported = record.default;
  if (exported && typeof exported === 'object' && !Array.isArray(exported)) {
    return exported as I18nResource;
  }
  if ('default' in record && Object.keys(record).every((key) => key === 'default' || key === '__esModule')) {
    return null;
  }
  return record;
}

function isUsable(data: unknown): data is I18nResource {
  return !!data && typeof data === 'object' && !Array.isArray(data) && Object.keys(data as object).length > 0;
}

function splitResources(namespaces: readonly string[], data: I18nResource): Record<string, I18nResource> {
  if (namespaces.length === 1) return { [namespaces[0]]: data };
  const parts: Record<string, I18nResource> = {};
  for (const name of namespaces) {
    const slice = data[name];
    if (slice && typeof slice === 'object' && !Array.isArray(slice)) {
      parts[name] = slice as I18nResource;
    }
  }
  return parts;
}

function createGate(): LoadGate {
  let resolve: (usable: boolean) => void = () => {};
  const promise = new Promise<boolean>((resolvePromise) => {
    resolve = resolvePromise;
  });
  return { promise, resolve };
}

/**
 * i18next backend that loads a namespace when it is first used.
 * A successful bundle for the active language does not download the fallback language.
 * Set `maxRetries: 0` on i18next so a failed read can be attempted again on the next language change.
 */
export function createI18nResourceBackend(options: I18nResourceBackendOptions) {
  const { fallbackLng } = options;
  const groups = new Map<string, ResourceGroup>();
  const warned = new Set<string>();
  const batch = new Map<string, LoadGate>();
  let batchScheduled = false;
  let bound: i18n | undefined;
  let requestedLanguage: string | undefined;
  const overlays = new Map<string, OverlayCall[]>();
  const loaderOverlays = new Map<string, LoaderOverlay[]>();
  let writingFramework = false;
  let resourceApi: ResourceApi | undefined;

  function queueOverlay(lng: string, ns: string, call: OverlayCall): boolean {
    if (writingFramework) return false;
    if (lng.includes('.')) return false;
    if (!groups.has(`${lng}|${ns}`)) return false;
    if (isUsable(bound?.getResourceBundle(lng, ns))) return false;
    const key = `${lng}|${ns}`;
    const queued = overlays.get(key);
    if (queued) queued.push(call);
    else overlays.set(key, [call]);
    return true;
  }

  function flushOverlays(language: string, namespaces: readonly string[]) {
    const api = resourceApi;
    if (!api) return;
    for (const name of namespaces) {
      const key = `${language}|${name}`;
      const queued = overlays.get(key);
      if (!queued || queued.length === 0) continue;
      overlays.delete(key);
      for (const call of queued) {
        if (call.kind === 'bundle') {
          api.addResourceBundle(language, name, call.resources, call.deep, call.overwrite, call.options);
        } else if (call.kind === 'resource') {
          api.addResource(language, name, call.key, call.value, call.options);
        } else {
          api.addResources(language, name, call.resources);
        }
      }
    }
  }

  function installResourceOverlay(instance: i18n) {
    const api: ResourceApi = {
      addResource: instance.addResource.bind(instance),
      addResources: instance.addResources.bind(instance),
      addResourceBundle: instance.addResourceBundle.bind(instance),
    };
    resourceApi = api;
    instance.addResource = (lng, ns, key, value, options) => {
      if (queueOverlay(lng, ns, { kind: 'resource', key, value, options })) return instance;
      return api.addResource(lng, ns, key, value, options);
    };
    instance.addResources = (lng, ns, resources) => {
      if (queueOverlay(lng, ns, { kind: 'resources', resources: resources as Record<string, unknown> })) return instance;
      return api.addResources(lng, ns, resources);
    };
    instance.addResourceBundle = (lng, ns, resources, deep, overwrite, options) => {
      if (queueOverlay(lng, ns, {
        kind: 'bundle',
        resources: resources as Record<string, unknown>,
        deep,
        overwrite,
        options,
      })) return instance;
      return api.addResourceBundle(lng, ns, resources, deep, overwrite, options);
    };
  }

  function warnMissing(language: string, namespace: string) {
    if (process.env.NODE_ENV === 'production') return;
    const key = `${language}|${namespace}`;
    if (warned.has(key)) return;
    warned.add(key);
    console.warn(`[i18n] No resource registered for "${language}" namespace "${namespace}".`);
  }

  function loadWithRetries(
    loader: I18nResourceLoader,
    namespaces: readonly string[],
  ): Promise<Record<string, I18nResource>> {
    return (async () => {
      let lastError: unknown;
      for (let attempt = 0; attempt < RETRIES; attempt += 1) {
        try {
          const data = unwrap(await loader());
          if (!data) throw new Error('Invalid i18n resource');
          const parts = splitResources(namespaces, data);
          if (namespaces.length > 1 && Object.keys(parts).length === 0) {
            throw new Error('Invalid i18n resource');
          }
          return parts;
        } catch (error) {
          lastError = error;
        }
      }
      throw lastError instanceof Error ? lastError : new Error(String(lastError));
    })();
  }

  function loadGroup(group: ResourceGroup): Promise<Record<string, I18nResource>> {
    if (group.pending) return group.pending;
    const pending = loadWithRetries(group.loader, group.namespaces);
    group.pending = pending;
    pending.catch(() => {
      if (group.pending === pending) group.pending = undefined;
    });
    return pending;
  }

  function loadOverlay(overlay: LoaderOverlay): Promise<Record<string, I18nResource>> {
    if (overlay.pending) return overlay.pending;
    const pending = loadWithRetries(overlay.loader, overlay.namespaces);
    overlay.pending = pending;
    pending.catch(() => {
      if (overlay.pending === pending) overlay.pending = undefined;
    });
    return pending;
  }

  async function applyLoaderOverlays(language: string, namespaces: readonly string[]) {
    const api = resourceApi;
    if (!api || !bound) return;
    const seen = new Set<LoaderOverlay>();
    for (const name of namespaces) {
      const list = loaderOverlays.get(`${language}|${name}`);
      if (!list) continue;
      for (const overlay of list) {
        if (seen.has(overlay)) continue;
        seen.add(overlay);
        try {
          const parts = await loadOverlay(overlay);
          for (const nsName of overlay.namespaces) {
            const slice = parts[nsName];
            if (!isUsable(slice)) continue;
            api.addResourceBundle(language, nsName, slice, overlay.deep, overlay.overwrite, overlay.options);
          }
        } catch (error: unknown) {
          const err = error instanceof Error ? error : new Error(String(error));
          console.error(`[i18n] Failed to apply overlay for "${language}" namespace "${name}".`, err);
        }
      }
    }
  }

  function installSiblings(language: string, namespace: string, group: ResourceGroup, parts: Record<string, I18nResource>) {
    if (!bound) return;
    writingFramework = true;
    try {
      for (const name of group.namespaces) {
        if (name === namespace) continue;
        const extra = parts[name];
        if (!isUsable(extra) || isUsable(bound.getResourceBundle(language, name))) continue;
        bound.addResourceBundle(language, name, extra, true, true);
      }
    } finally {
      writingFramework = false;
    }
  }

  function load(language: string, namespace: string, done: ReadCallback) {
    const group = groups.get(`${language}|${namespace}`);
    if (!group) {
      warnMissing(language, namespace);
      done(null, null);
      return;
    }
    void loadGroup(group).then(
      async (parts) => {
        installSiblings(language, namespace, group, parts);
        const slice = parts[namespace];
        const api = resourceApi;
        // Install the primary slice before overlays so deep merge sees framework keys.
        // Must finish overlays before done() so init does not resolve too early.
        if (api && bound && isUsable(slice) && !isUsable(bound.getResourceBundle(language, namespace))) {
          writingFramework = true;
          try {
            api.addResourceBundle(language, namespace, slice, true, true);
          } finally {
            writingFramework = false;
          }
        }
        await applyLoaderOverlays(language, group.namespaces);
        flushOverlays(language, group.namespaces);
        const final = bound?.getResourceBundle(language, namespace);
        done(null, isUsable(final) ? final : (isUsable(slice) ? slice : null));
      },
      (error: unknown) => {
        const err = error instanceof Error ? error : new Error(String(error));
        console.error(`[i18n] Failed to load "${language}" namespace "${namespace}".`, err);
        // Pass an object so i18next clears the failed state (requires maxRetries: 0)
        // and a later language change can try this bundle again. The object is not stored.
        // Leave queued host overlays in place so hasResourceBundle stays false.
        done(err, {});
      },
    );
  }

  function scheduleBatchClear() {
    if (batchScheduled) return;
    batchScheduled = true;
    queueMicrotask(() => {
      batch.clear();
      batchScheduled = false;
    });
  }

  function settle(gate: LoadGate, err: Parameters<ReadCallback>[0], data: Parameters<ReadCallback>[1], callback: ReadCallback) {
    gate.resolve(!err && isUsable(data));
    callback(err, data);
  }

  const backend: BackendModule = {
    type: 'backend',
    init() {},
    read(language, namespace, callback) {
      scheduleBatchClear();
      if (language === fallbackLng) {
        const gate = batch.get(namespace);
        if (gate) {
          gate.promise.then((usable) => {
            if (usable) callback(null, null);
            else load(language, namespace, callback);
          });
          return;
        }
        // The active bundle was already in the store, so i18next never called read() for it.
        const active = requestedLanguage || bound?.language;
        if (active && active !== fallbackLng && isUsable(bound?.getResourceBundle(active, namespace))) {
          callback(null, null);
          return;
        }
      }

      const gate = createGate();
      if (language !== fallbackLng) batch.set(namespace, gate);
      load(language, namespace, (err, data) => settle(gate, err, data, callback));
    },
  };

  function register(
    lng: string,
    ns: I18nNamespace,
    loader: I18nResourceLoader,
    deep?: boolean,
    overwrite?: boolean,
    options?: I18nResourceBundleOptions,
  ): void | Promise<void> {
    const namespaces = typeof ns === 'string' ? [ns] : [...ns];
    if (namespaces.length === 0) return;

    const existing = namespaces.filter((name) => groups.has(`${lng}|${name}`));
    const fresh = namespaces.filter((name) => !groups.has(`${lng}|${name}`));

    let applying: Promise<void> | undefined;
    if (existing.length > 0) {
      const overlay: LoaderOverlay = {
        namespaces: existing,
        loader,
        deep: deep ?? true,
        overwrite: overwrite ?? false,
        options,
      };
      for (const name of existing) {
        const key = `${lng}|${name}`;
        const list = loaderOverlays.get(key);
        if (list) list.push(overlay);
        else loaderOverlays.set(key, [overlay]);
      }
      if (bound?.isInitialized && bound.language === lng) {
        const ready = existing.filter((name) => isUsable(bound?.getResourceBundle(lng, name)));
        if (ready.length > 0) {
          applying = applyLoaderOverlays(lng, ready);
        }
      }
    }

    if (fresh.length === 0) return applying;

    const group: ResourceGroup = { namespaces: fresh, loader };
    for (const name of fresh) {
      groups.set(`${lng}|${name}`, group);
    }
    if (!bound?.isInitialized || bound.language !== lng) return applying;
    const configured = bound.options.ns;
    const configuredList = typeof configured === 'string' ? [configured] : configured ?? [];
    const reload = fresh.filter((name) => {
      if (!configuredList.includes(name)) return false;
      return !isUsable(bound?.getResourceBundle(lng, name));
    });
    if (reload.length === 0) return applying;
    void bound.reloadResources([lng], reload);
    return applying;
  }

  function bind(instance: i18n) {
    bound = instance;
    instance.on('languageChanging', (lng) => {
      if (lng) requestedLanguage = lng;
    });
    const originalInit = instance.init.bind(instance);
    instance.init = ((...args: Parameters<i18n['init']>) => {
      const pending = originalInit(...args);
      // init() assigns addResource* synchronously, then defers load() with setTimeout
      // when initAsync is true. Wrap the methods before returning to the caller.
      installResourceOverlay(instance);
      return pending;
    }) as i18n['init'];
  }

  return { backend, register, bind };
}
