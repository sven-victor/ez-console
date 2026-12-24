# Frontend Components Guide

This guide covers using built-in components and creating custom components in EZ-Console.

## Built-in Components

### EZApp

Main application component that provides the entire app structure. Exported as `EZApp` with type `EZAppProps`:

```typescript
import { EZApp } from 'ez-console';
import type { EZAppProps } from 'ez-console';
```

**Props** (`EZAppProps`):

| Prop | Type | Description |
|------|------|-------------|
| `basePath` | `string?` | Base path (declared but routing uses Vite `BASE_URL`) |
| `extraPrivateRoutes` | `IRoute[]?` | Additional authenticated routes |
| `extraPublicRoutes` | `IRoute[]?` | Additional public routes (e.g. custom login) |
| `transformRouter` | `(routes: IRoute[]) => IRoute[]` | Transform the full route tree before rendering |
| `transformSettingTabs` | `(items) => items` | Transform system settings tab items |
| `transformLangConfig` | `(langs) => langs` | Transform language configuration |
| `menuStyle` | `'dark' \| 'light'` | Menu style for every layout preset. Default: `'dark'` for `classic`, `'light'` for the others |
| `transformHeaderItems` | `(items) => items` | Transform header action items |
| `layout` | `LayoutRender \| AppLayoutConfig` | Replace the shell (`(ctx) => ReactNode`) or override `siderProps`, `menuProps`, `logo`, `breadcrumb`, `footer`, and `contentWrapper`. `siderProps.width` overrides `siderWidth`; `siderProps.theme` and `menuProps.theme` override `menuStyle` (see Menu theme below) |
| `layoutPreset` | `'classic' \| 'workspace' \| 'topnav' \| 'mix'` | Built-in shell. Default `'classic'`. Ignored when `layout` is a render function. |
| `aiChatProps` | `AIChatProps?` | Props forwarded to the built-in AI chat component. Includes `ephemeralSystemPrompts` (host system prompts on every request) and `defaultSkillDomains` (domains selected by default; omitted means the client sends `domains: []`) |
| `style` | `GlobalStyleFn?` | Theme-aware global CSS, rendered inside `ThemeProvider` via `createGlobalStyle`. The function receives `{ theme }` and must stay referentially stable |
| `themeProviderProps` | `Omit<ThemeProviderProps, 'children'>?` | Extra props for antd-style `ThemeProvider`, including `theme`. Theme mode is still stored locally; a passed `onThemeModeChange` runs after that |
| `configProviderProps` | `Omit<ConfigProviderProps, 'children' \| 'locale'>?` | Extra props for the inner antd `ConfigProvider`. `locale` follows the active i18n language |

```typescript
<EZApp
  basePath='/'
  extraPrivateRoutes={[...]}
  extraPublicRoutes={[...]}
  menuStyle="dark"
  transformHeaderItems={(items) => [...items, <MyCustomButton />]}
/>
```

### PermissionGuard

Conditionally renders content based on permissions:

```typescript
import { PermissionGuard } from 'ez-console';

<PermissionGuard permission="product:create">
  <Button type="primary">Create Product</Button>
</PermissionGuard>
```

**Props** (`PermissionGuardProps`):

| Prop | Type | Description |
|------|------|-------------|
| `permission` | `string?` | Single permission code to check |
| `permissions` | `string[]?` | Multiple permission codes to check |
| `checkAll` | `boolean?` | When using `permissions`, check all (true) or any (false, default) |
| `fallback` | `ReactNode?` | Content to display when permission is denied (default: `null`) |
| `children` | `ReactNode` | Content to display when permission is granted |

### AdminGuard

Only renders content for admin users:

```typescript
import { AdminGuard } from 'ez-console';

<AdminGuard fallback={<p>Admin access required</p>}>
  <DangerousAdminPanel />
</AdminGuard>
```

### AppLayout

Pre-built layout with sidebar and header (exported as `AppLayout`, not `Layout`):

```typescript
import { EZApp } from 'ez-console';

// Already included in EZApp. Override parts of the default shell:
<EZApp
  layout={{
    siderProps: { width: 200 },
    logo: ({ collapsed, siteName, logo }) => (collapsed ? logo : <span>{siteName}</span>),
    breadcrumb: false,
    footer: false,
    contentWrapper: false,
  }}
/>

// Or replace the shell with a function. A function and a config object are mutually exclusive.
<EZApp layout={(ctx) => <CustomShell {...ctx} />} />
```

`logo`, `footer`, and `contentWrapper` use `false` to remove that region. Omit them to keep the default. A `logo` render function receives `collapsed`, `siteIconUrl`, `siteName`, the global `theme` (`dark` or `light`), the current `layout` preset, and the default `logo` node. `siteName` already uses the site basic-config name for the active language. Classic and workspace show the logo and site name while the sider is expanded, and only the logo while it is collapsed. `siderProps.collapsed` controls the sider; otherwise `AppLayout` keeps the collapsed state and still calls `siderProps.onCollapse`.

`EZApp` and `AppLayout` accept `layoutPreset` to pick a built-in shell. Omit it to keep the classic layout. A `layout` render function still replaces the shell and ignores `layoutPreset`.

**Menu theme.** `menuStyle` colors the menu area of every preset: the sider in `classic` and `workspace`, the header in `topnav`, and both the header and the sider in `mix`. The antd props override it: `siderProps.theme` sets the sider (the sider menu follows it), and `menuProps.theme` sets the menus (and the header that holds a menu in `topnav` and `mix`). In global dark mode `menuStyle` is ignored and every area uses the dark palette.

| Preset | Shell |
|--------|--------|
| `classic` | Dark sider, nested menu, breadcrumb, and the full header action list. This is the default. |
| `workspace` | Light grouped sider. First-level entries keep route order: a page without children sits at the top level, and a module is a section whose children are marked by a thin bar. A first-level entry without an icon gets a default one. The organization switcher sits in the sider. User, theme, and language live in the sider footer. The header keeps collapse, inbox, and tasks. |
| `topnav` | No sider. First-level items with children open as dropdowns. The header keeps the full action list. There is no breadcrumb row. |
| `mix` | First-level modules sit in the header. The sider shows only the current module's children. Leaf pages such as the dashboard hide the sider. Clicking a header module opens its first child page. There is no breadcrumb row; the sider collapse control stays at the bottom of the sider. |

#### In-page Drawer and Modal

Ant Design `Drawer` and `Modal` mount on `document.body` with `position: fixed`, so an open overlay covers the whole viewport, including the AI sidebar. Page overlays should open inside the page column (`.site-layout`: header, content, and footer). The left menu and the AI sidebar sit outside that column and stay usable.

`AppLayout` already makes `.site-layout` the containing block (`position: relative`, `isolation: isolate`, `overflow: hidden`) and overrides the overlay roots so they fill that column:

```css
.site-layout > .ant-drawer {
  position: absolute;
}
.site-layout > .ant-modal-root > .ant-modal-wrap {
  position: absolute;
}
```

Pass `getContainer=".site-layout"` only. Do not set `rootStyle`; the rules above replace `rootStyle={{ position: 'absolute' }}`.

```tsx
<Drawer
  open={open}
  onClose={onClose}
  width={800}
  getContainer=".site-layout"
  styles={{ wrapper: { maxWidth: '100%' } }}
>
  {children}
</Drawer>

<Modal open={open} onCancel={onClose} getContainer=".site-layout">
  {children}
</Modal>
```

- `getContainer=".site-layout"` portals the overlay into the page column. Because the container is not `document.body`, Ant Design does not lock body scroll, so the AI sidebar keeps scrolling. `Modal.confirm` and the other static methods accept the same `getContainer`.
- `.ant-drawer` contains both the mask and the panel, so the drawer rule keeps the whole drawer inside `.site-layout`. The modal rule positions `.ant-modal-wrap` (the dialog) inside `.site-layout`. The modal mask (`.ant-modal-mask`) stays `position: fixed` and still covers the viewport.
- For a `Drawer`, `styles.wrapper.maxWidth: '100%'` keeps the panel inside the column when the AI sidebar is open and the column is narrower than `width`.
- Nested drawers do not inherit `getContainer`. The layout rule is a direct-child selector (`.site-layout > .ant-drawer`), so each layer must set `getContainer=".site-layout"` itself. An inner drawer left at the default container mounts on `document.body` with `position: fixed` and covers the AI sidebar. A `Modal` opened from a drawer is a separate portal and needs its own `getContainer` too.

```tsx
<Drawer open={outerOpen} onClose={closeOuter} width={800} getContainer=".site-layout">
  <Drawer open={innerOpen} onClose={closeInner} width={480} getContainer=".site-layout">
    {children}
  </Drawer>
</Drawer>
```

Reference: `web/src/components/Layout.tsx`, `web/src/pages/system/settings/SystemSettings/AITraceViewer.tsx`, `web/src/pages/authorization/role/RoleDrawer.tsx`, and `web/src/pages/authorization/user/UserList.tsx`.

A custom `layout` render must keep an element with class `site-layout`, the three containing-block properties, and the two child rules above. Without that element, `getContainer=".site-layout"` falls back to `document.body`. Without the child rules, the overlay stays `position: fixed` and covers the AI sidebar.

### Loading

Loading spinner component:

```typescript
import { Loading } from 'ez-console';

<Loading />
```

### Other Exported Components

The `ez-console` package also exports the following components:

| Component | Description |
|-----------|-------------|
| `Actions` | Action buttons component |
| `Avatar`, `AvatarUpload` | User avatar display and upload |
| `DynamicIcon`, `getIconByName` | Dynamic Ant Design icon renderer |
| `HeaderDropdown` | Dropdown for the header area |
| `LabelCreater` | Label/tag creation component |
| `LanguageSwitch` | Language switcher with `AllLangUIConfig` |
| `PrivateRoute` | Route wrapper that requires authentication |
| `Table` | Enhanced table component with refs (`TableRefProps`, `TableActionRefProps`) |
| `AIChat`, `AIChatModal`, `AIChatButton`, `AIChatSider` | AI chat UI components |
| `MarkdownViewer`, `MarkdownCode` | Markdown rendering components |
| `Forbidden`, `NotFound` | Error page components (403, 404) |
| `JsonSchemaConfigForm`, `JsonSchemaConfigFormItem` | JSON Schema-driven configuration forms |

**Hooks:**

| Hook | Description |
|------|-------------|
| `useAuth` | Authentication context (`{ user, loading, login, logout, ... }`) |
| `usePermission` | Permission checking (`{ hasPermission, isAdmin, ... }`) |
| `useSite` | Site configuration and org context |
| `useAI` | AI chat context |
| `useTranslation` | i18next translation hook (re-exported from `react-i18next`) |

**Utilities:**

| Export | Description |
|--------|-------------|
| `withSuspense` | Wraps a lazy component in `<Suspense>` with `<Loading />` fallback |
| `i18n` | The i18next instance |
| `apiGet`, `apiPost`, `apiPut`, `apiDelete` | Typed HTTP helpers (Axios-based) |
| `client` | The Axios client instance |
| `request`, `fetchSSE` | Lower-level request functions |
| `api` | Merged API modules (authorization, base, oauth, system, tasks) |

**Route types:**

| Type | Description |
|------|-------------|
| `IRoute` | `IRouteItem \| IRouteGroup` |
| `IRouteItem` | Route leaf: `{ path?, element, name?, icon?, index, permissions?, hideInMenu? }` |
| `IRouteGroup` | Route group: `{ path?, children, name?, icon?, permissions?, hideInMenu? }` |

## Creating Reusable Components

### Table Component

```typescript
// src/components/DataTable.tsx
import { Table, Button, Space } from 'antd';
import { TableProps } from 'antd/es/table';
import { EditOutlined, DeleteOutlined } from '@ant-design/icons';

interface DataTableProps<T> extends TableProps<T> {
  onEdit?: (record: T) => void;
  onDelete?: (record: T) => void;
  canEdit?: boolean;
  canDelete?: boolean;
}

export function DataTable<T extends { id: string }>({
  onEdit,
  onDelete,
  canEdit = false,
  canDelete = false,
  columns,
  ...props
}: DataTableProps<T>) {
  const actionColumn = {
    title: 'Actions',
    key: 'actions',
    render: (_: any, record: T) => (
      <Space>
        {canEdit && onEdit && (
          <Button
            type="link"
            icon={<EditOutlined />}
            onClick={() => onEdit(record)}
          >
            Edit
          </Button>
        )}
        {canDelete && onDelete && (
          <Button
            type="link"
            danger
            icon={<DeleteOutlined />}
            onClick={() => onDelete(record)}
          >
            Delete
          </Button>
        )}
      </Space>
    ),
  };

  const finalColumns = [...(columns || []), actionColumn];

  return <Table columns={finalColumns} {...props} />;
}
```

### Form Component

```typescript
// src/components/FormModal.tsx
import { Modal, Form, FormInstance } from 'antd';
import { ReactNode } from 'react';

interface FormModalProps {
  title: string;
  visible: boolean;
  loading?: boolean;
  form: FormInstance;
  onOk: () => void;
  onCancel: () => void;
  children: ReactNode;
}

export const FormModal: React.FC<FormModalProps> = ({
  title,
  visible,
  loading,
  form,
  onOk,
  onCancel,
  children,
}) => {
  return (
    <Modal
      title={title}
      open={visible}
      onOk={onOk}
      onCancel={onCancel}
      confirmLoading={loading}
    >
      <Form form={form} layout="vertical">
        {children}
      </Form>
    </Modal>
  );
};
```

### Search Form Component

```typescript
// src/components/SearchForm.tsx
import { Form, Input, Button, Row, Col, Space } from 'antd';
import { FormInstance } from 'antd/es/form';
import { useTranslation } from 'ez-console';

interface SearchFormProps {
  form: FormInstance;
  onSearch: (values: any) => void;
  onReset: () => void;
  children?: React.ReactNode;
}

export const SearchForm: React.FC<SearchFormProps> = ({
  form,
  onSearch,
  onReset,
  children,
}) => {
  const { t } = useTranslation();

  return (
    <Form form={form} layout="vertical" onFinish={onSearch}>
      <Row gutter={16}>
        {children}
      </Row>
      <Row>
        <Col>
          <Space>
            <Button type="primary" htmlType="submit">
              {t('common.search')}
            </Button>
            <Button onClick={onReset}>
              {t('common.reset')}
            </Button>
          </Space>
        </Col>
      </Row>
    </Form>
  );
};
```

### Confirm Delete Component

```typescript
// src/components/ConfirmDelete.tsx
import { Modal } from 'antd';
import { useTranslation } from 'ez-console';
import { ExclamationCircleOutlined } from '@ant-design/icons';

export const useConfirmDelete = () => {
  const { t } = useTranslation();

  return (onConfirm: () => void, itemName?: string) => {
    Modal.confirm({
      title: t('common.confirmDelete'),
      icon: <ExclamationCircleOutlined />,
      content: itemName
        ? t('common.confirmDeleteItem', { item: itemName })
        : t('common.confirmDeleteMessage'),
      okText: t('common.confirm'),
      okType: 'danger',
      cancelText: t('common.cancel'),
      onOk: onConfirm,
    });
  };
};
```

## Component Patterns

### List-Detail Pattern

```typescript
// src/pages/products/index.tsx
import { useState } from 'react';
import ProductList from './ProductList';
import ProductDetail from './ProductDetail';

export const ProductsPage: React.FC = () => {
  const [selectedId, setSelectedId] = useState<string | null>(null);

  if (selectedId) {
    return (
      <ProductDetail
        id={selectedId}
        onBack={() => setSelectedId(null)}
      />
    );
  }

  return (
    <ProductList
      onSelect={(id) => setSelectedId(id)}
    />
  );
};
```

### Master-Detail Pattern

```typescript
// src/pages/orders/OrderDetail.tsx
import { Tabs } from 'antd';
import OrderInfo from './OrderInfo';
import OrderItems from './OrderItems';
import OrderHistory from './OrderHistory';

export const OrderDetail: React.FC<{ id: string }> = ({ id }) => {
  return (
    <Tabs
      items={[
        {
          key: 'info',
          label: 'Order Information',
          children: <OrderInfo id={id} />,
        },
        {
          key: 'items',
          label: 'Items',
          children: <OrderItems id={id} />,
        },
        {
          key: 'history',
          label: 'History',
          children: <OrderHistory id={id} />,
        },
      ]}
    />
  );
};
```

### Form with Steps

```typescript
// src/pages/products/ProductWizard.tsx
import { Steps, Button } from 'antd';
import { useState } from 'react';

export const ProductWizard: React.FC = () => {
  const [current, setCurrent] = useState(0);
  const [formData, setFormData] = useState({});

  const steps = [
    {
      title: 'Basic Info',
      content: <BasicInfoForm data={formData} onChange={setFormData} />,
    },
    {
      title: 'Pricing',
      content: <PricingForm data={formData} onChange={setFormData} />,
    },
    {
      title: 'Images',
      content: <ImagesForm data={formData} onChange={setFormData} />,
    },
  ];

  return (
    <div>
      <Steps current={current} items={steps} />
      <div style={{ marginTop: 24 }}>
        {steps[current].content}
      </div>
      <div style={{ marginTop: 24 }}>
        {current > 0 && (
          <Button onClick={() => setCurrent(current - 1)}>
            Previous
          </Button>
        )}
        {current < steps.length - 1 && (
          <Button type="primary" onClick={() => setCurrent(current + 1)}>
            Next
          </Button>
        )}
        {current === steps.length - 1 && (
          <Button type="primary" onClick={handleSubmit}>
            Submit
          </Button>
        )}
      </div>
    </div>
  );
};
```

## Styling Components

### Using Ant Design Theme

```typescript
// src/App.tsx
import { ConfigProvider } from 'antd';

<ConfigProvider
  theme={{
    token: {
      colorPrimary: '#1890ff',
      borderRadius: 6,
      fontSize: 14,
    },
    components: {
      Button: {
        colorPrimary: '#00b96b',
      },
    },
  }}
>
  <EZApp />
</ConfigProvider>
```

### Inline Styles

```typescript
<div style={{
  padding: 24,
  background: '#fff',
  minHeight: 360,
}}>
  Content
</div>
```

### CSS Modules

```typescript
// styles.module.css
.container {
  padding: 24px;
  background: #fff;
}

// Component.tsx
import styles from './styles.module.css';

<div className={styles.container}>
  Content
</div>
```

## Best Practices

1. **Component Composition**: Break down complex components into smaller, reusable pieces
2. **Props Typing**: Always define TypeScript interfaces for props
3. **Default Props**: Provide sensible defaults
4. **Error Boundaries**: Wrap components in error boundaries
5. **Loading States**: Show loading indicators during async operations
6. **Empty States**: Handle empty data gracefully
7. **Accessibility**: Use semantic HTML and ARIA attributes
8. **Performance**: Use React.memo for expensive components
9. **Testing**: Write tests for components
10. **Documentation**: Document component props and usage

## Next Steps

- Learn about [Internationalization](./11-i18n.md)
- Explore [Frontend Development](./04-frontend-development.md)
- Review [API Best Practices](./09-api-best-practices.md)



