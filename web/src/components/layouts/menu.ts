import type { ItemType as MenuItemType, MenuItemType as MenuLeafItem } from 'antd/es/menu/interface';

export interface MenuRouteInput {
  path?: string;
  name?: string;
  icon?: unknown;
  hideInMenu?: boolean;
  index?: boolean;
  permissions?: string[];
  children?: MenuRouteInput[];
}

export interface VisibleMenuRoute {
  key: string;
  name: string;
  path?: string;
  icon?: unknown;
  children?: VisibleMenuRoute[];
}

type Translate = (key: string, opts?: { defaultValue?: string }) => string;

function titleOf(name: string): string {
  return name.replace(/_/g, ' ').split(' ').map((word) => word.charAt(0).toUpperCase() + word.slice(1)).join(' ');
}

function allowed(route: MenuRouteInput, hasPermission: (code: string) => boolean): boolean {
  if (!route.permissions || route.permissions.length === 0) return true;
  return route.permissions.some((code) => hasPermission(code));
}

function toVisibleRoute(
  route: MenuRouteInput,
  children: VisibleMenuRoute[] | undefined,
): VisibleMenuRoute {
  return {
    key: route.path ?? route.name!,
    name: route.name!,
    path: route.path,
    icon: route.icon,
    children: children && children.length > 0 ? children : undefined,
  };
}

function filterNamedMenuRoute(
  route: MenuRouteInput,
  hasPermission: (code: string) => boolean,
  filterChildren: (routes: MenuRouteInput[], hasPermission: (code: string) => boolean) => VisibleMenuRoute[],
): VisibleMenuRoute[] {
  if (route.hideInMenu || !route.name || !allowed(route, hasPermission)) {
    return [];
  }
  if (route.children) {
    const children = filterChildren(route.children, hasPermission);
    if (children.length === 0) {
      // Pathless index pages and hideInMenu children are not menu items.
      // A named parent with a path then renders as a leaf.
      if (!route.path) return [];
      return [{
        key: route.path,
        name: route.name,
        path: route.path,
        icon: route.icon,
      }];
    }
    // A module whose only remaining child is its own index page stays a leaf.
    if (
      children.length === 1
      && route.path
      && children[0].path === route.path
      && children[0].name === route.name
      && !children[0].children
    ) {
      return [{
        key: route.path,
        name: route.name,
        path: route.path,
        icon: route.icon,
      }];
    }
    return [toVisibleRoute(route, children)];
  }
  // A child without a path is not a menu item.
  if (!route.path) return [];
  return [{
    key: route.path,
    name: route.name,
    path: route.path,
    icon: route.icon,
  }];
}

export function filterVisibleMenuRoutes(
  routes: MenuRouteInput[],
  hasPermission: (code: string) => boolean,
): VisibleMenuRoute[] {
  // Layout.tsx flattens unnamed groups only one level, then drops remaining unnamed routes.
  return routes.flatMap((route) => {
    if (route.children && !route.name) {
      return route.children;
    }
    return [route];
  }).flatMap((route) => filterNamedMenuRoute(route, hasPermission, filterVisibleMenuRoutes));
}

function translateFirst(t: Translate, keys: string[], defaultValue: string): string {
  for (const key of keys) {
    const translated = t(key, { defaultValue: '' });
    if (translated) return translated;
  }
  return defaultValue;
}

function labelOf(route: VisibleMenuRoute, parents: string[], t: Translate): string {
  const nested = `menu.${[...parents, route.name].join('.')}`;
  const keys = parents.length > 0 ? [nested, `menu.${route.name}`] : [nested];
  return translateFirst(t, keys, titleOf(route.name));
}

function groupLabelOf(route: VisibleMenuRoute, parents: string[], t: Translate): string {
  const nested = `menu.${[...parents, route.name, route.name].join('.')}`;
  return translateFirst(t, [nested, `menu.${route.name}`], titleOf(route.name));
}

function toClassicItem(route: VisibleMenuRoute, parents: string[], t: Translate): MenuItemType {
  if (route.children && route.children.length > 0) {
    return {
      key: route.key,
      icon: route.icon as MenuLeafItem['icon'],
      label: groupLabelOf(route, parents, t),
      children: route.children.map((child) => toClassicItem(child, [...parents, route.name], t)),
    };
  }
  return {
    key: route.path ?? route.key,
    icon: route.icon as MenuLeafItem['icon'],
    label: labelOf(route, parents, t),
  };
}

export function buildClassicMenuItems(routes: VisibleMenuRoute[], t: Translate): MenuItemType[] {
  return routes.map((route) => toClassicItem(route, [], t));
}

function flattenLeaves(routes: VisibleMenuRoute[], parents: string[], t: Translate): MenuItemType[] {
  return routes.flatMap((route) => {
    if (route.children && route.children.length > 0) {
      return flattenLeaves(route.children, [...parents, route.name], t);
    }
    if (!route.path) return [];
    return [{
      key: route.path,
      icon: route.icon as MenuLeafItem['icon'],
      label: labelOf(route, parents, t),
    }];
  });
}

/** First-level leaves and groups keep route order; nested groups are flattened into their section. */
export function buildWorkspaceMenuItems(routes: VisibleMenuRoute[], t: Translate): MenuItemType[] {
  return routes.flatMap((route): MenuItemType[] => {
    if (route.children && route.children.length > 0) {
      return [{
        key: route.key,
        icon: route.icon as MenuLeafItem['icon'],
        label: groupLabelOf(route, [], t),
        children: flattenLeaves(route.children, [route.name], t),
      }];
    }
    return flattenLeaves([route], [], t);
  });
}

/** A collapsed menu shows icons only, so a first-level item without one would be blank. */
export function withFallbackIcon(items: MenuItemType[], icon: MenuLeafItem['icon']): MenuItemType[] {
  return items.map((item) => (item && !('icon' in item && item.icon) ? { ...item, icon } : item));
}

export function workspaceSectionKeys(items: MenuItemType[]): string[] {
  return items.flatMap((item) => {
    if (!item || !('children' in item) || !item.children || !('key' in item) || item.key == null) {
      return [];
    }
    return [String(item.key)];
  });
}

export function buildTopnavMenuItems(routes: VisibleMenuRoute[], t: Translate): MenuItemType[] {
  return buildClassicMenuItems(routes, t);
}

export function buildMixHeaderItems(routes: VisibleMenuRoute[], t: Translate): MenuItemType[] {
  return routes.map((route) => ({
    key: route.path ?? route.name,
    icon: route.icon as MenuLeafItem['icon'],
    label: route.children && route.children.length > 0
      ? groupLabelOf(route, [], t)
      : labelOf(route, [], t),
  }));
}

function matchScore(route: VisibleMenuRoute, pathname: string): number {
  let best = -1;
  if (route.path && (pathname === route.path || (route.path !== '/' && pathname.startsWith(route.path + '/')))) {
    best = route.path.length;
  }
  for (const child of route.children ?? []) {
    best = Math.max(best, matchScore(child, pathname));
  }
  return best;
}

export function findMixModule(routes: VisibleMenuRoute[], pathname: string): VisibleMenuRoute | undefined {
  let best: VisibleMenuRoute | undefined;
  let bestScore = -1;
  for (const route of routes) {
    const score = matchScore(route, pathname);
    if (score > bestScore) {
      best = route;
      bestScore = score;
    }
  }
  return bestScore >= 0 ? best : undefined;
}

export function buildMixSiderItems(routes: VisibleMenuRoute[], pathname: string, t: Translate): MenuItemType[] {
  const module = findMixModule(routes, pathname);
  if (!module?.children || module.children.length === 0) {
    return [];
  }
  return module.children.map((child) => toClassicItem(child, [module.name], t));
}

export function mixLandingPath(module: VisibleMenuRoute): string | undefined {
  if (module.children && module.children.length > 0) {
    for (const child of module.children) {
      const path = mixLandingPath(child);
      if (path) return path;
    }
  }
  return module.path;
}
