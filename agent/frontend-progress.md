# Frontend Progress Map

Ini peta kerja frontend Valeo WMS. Pakai file ini sebagai penanda cepat untuk membedakan area yang sudah kamu kerjakan, area yang baru dimulai, dan area bawaan starter.

## Legend

- `✅ Custom` = sudah kamu kerjakan atau sudah masuk area WMS
- `🟡 In Progress` = sudah disentuh, tapi belum selesai
- `⚪ Starter` = bawaan template, belum perlu dirombak

## Checklist Task Frontend

- `T-1` `✅ Custom` - Setup warna global, theme token emerald formal, dan konsistensi palette
- `F-1` `✅ Custom` - Layout update dan navigasi WMS
- `F-2` `✅ Custom` - `pages/spareparts/Index.tsx` daftar sparepart
- `F-3` `⚪ Starter` - `pages/spareparts/Create.tsx`
- `F-4` `⚪ Starter` - `pages/spareparts/Show.tsx`
- `F-5` `⚪ Starter` - `pages/spareparts/Edit.tsx`
- `F-6` `⚪ Starter` - `pages/stock/Out.tsx`
- `F-7` `⚪ Starter` - `pages/stock/In.tsx`
- `F-8` `⚪ Starter` - `pages/scanner/Index.tsx`
- `F-9` `⚪ Starter` - `pages/labels/Show.tsx`
- `F-10` `⚪ Starter` - `pages/reports/Index.tsx`

## File Yang Sudah Kamu Kerjakan

### Custom WMS

- [resources/js/pages/spareparts/index.tsx](../resources/js/pages/spareparts/index.tsx)
- [resources/js/components/features/spareparts/spareparts-summary-cards.tsx](../resources/js/components/features/spareparts/spareparts-summary-cards.tsx)
- [resources/js/components/features/spareparts/spareparts-table.tsx](../resources/js/components/features/spareparts/spareparts-table.tsx)
- [resources/js/components/features/spareparts/spareparts-table-rows.tsx](../resources/js/components/features/spareparts/spareparts-table-rows.tsx)
- [resources/js/components/features/spareparts/spareparts-filters.tsx](../resources/js/components/features/spareparts/spareparts-filters.tsx)
- [resources/js/components/features/spareparts/spareparts-pagination.tsx](../resources/js/components/features/spareparts/spareparts-pagination.tsx)
- [resources/js/components/features/spareparts/spareparts-utils.ts](../resources/js/components/features/spareparts/spareparts-utils.ts)
- [resources/js/components/features/spareparts/stock-status-badge.tsx](../resources/js/components/features/spareparts/stock-status-badge.tsx)
- [resources/js/components/ui/table.tsx](../resources/js/components/ui/table.tsx)
- [resources/js/types/wms.d.ts](../resources/js/types/wms.d.ts)

### Fondasi UI Yang Sudah Disesuaikan

- [resources/js/lib/utils.ts](../resources/js/lib/utils.ts)
- [resources/js/components/app-sidebar.tsx](../resources/js/components/app-sidebar.tsx)
- [resources/js/components/app-shell.tsx](../resources/js/components/app-shell.tsx)
- [resources/js/components/app-header.tsx](../resources/js/components/app-header.tsx)
- [resources/js/components/app-logo.tsx](../resources/js/components/app-logo.tsx)
- [resources/js/components/heading.tsx](../resources/js/components/heading.tsx)
- [resources/js/components/ui/button.tsx](../resources/js/components/ui/button.tsx)
- [resources/js/components/ui/badge.tsx](../resources/js/components/ui/badge.tsx)
- [resources/js/components/ui/input.tsx](../resources/js/components/ui/input.tsx)
- [resources/js/components/ui/card.tsx](../resources/js/components/ui/card.tsx)
- [resources/js/components/ui/select.tsx](../resources/js/components/ui/select.tsx)
- [resources/js/components/ui/sidebar.tsx](../resources/js/components/ui/sidebar.tsx)
- [resources/js/components/ui/breadcrumb.tsx](../resources/js/components/ui/breadcrumb.tsx)

## File Bawaan Starter

### Layout Dasar dan Auth

- [resources/js/app.tsx](../resources/js/app.tsx)
- [resources/js/layouts/app-layout.tsx](../resources/js/layouts/app-layout.tsx)
- [resources/js/layouts/app/app-header-layout.tsx](../resources/js/layouts/app/app-header-layout.tsx)
- [resources/js/layouts/app/app-sidebar-layout.tsx](../resources/js/layouts/app/app-sidebar-layout.tsx)
- [resources/js/layouts/auth-layout.tsx](../resources/js/layouts/auth-layout.tsx)
- [resources/js/layouts/auth/auth-card-layout.tsx](../resources/js/layouts/auth/auth-card-layout.tsx)
- [resources/js/layouts/auth/auth-simple-layout.tsx](../resources/js/layouts/auth/auth-simple-layout.tsx)
- [resources/js/layouts/auth/auth-split-layout.tsx](../resources/js/layouts/auth/auth-split-layout.tsx)
- [resources/js/pages/auth/login.tsx](../resources/js/pages/auth/login.tsx)
- [resources/js/pages/auth/register.tsx](../resources/js/pages/auth/register.tsx)
- [resources/js/pages/auth/forgot-password.tsx](../resources/js/pages/auth/forgot-password.tsx)
- [resources/js/pages/auth/reset-password.tsx](../resources/js/pages/auth/reset-password.tsx)
- [resources/js/pages/auth/verify-email.tsx](../resources/js/pages/auth/verify-email.tsx)
- [resources/js/pages/auth/confirm-password.tsx](../resources/js/pages/auth/confirm-password.tsx)
- [resources/js/pages/auth/two-factor-challenge.tsx](../resources/js/pages/auth/two-factor-challenge.tsx)

### Settings dan Halaman Umum

- [resources/js/pages/dashboard.tsx](../resources/js/pages/dashboard.tsx)
- [resources/js/pages/welcome.tsx](../resources/js/pages/welcome.tsx)
- [resources/js/pages/settings/profile.tsx](../resources/js/pages/settings/profile.tsx)
- [resources/js/pages/settings/security.tsx](../resources/js/pages/settings/security.tsx)
- [resources/js/pages/settings/appearance.tsx](../resources/js/pages/settings/appearance.tsx)
- [resources/js/layouts/settings/layout.tsx](../resources/js/layouts/settings/layout.tsx)
- [resources/js/components/appearance-tabs.tsx](../resources/js/components/appearance-tabs.tsx)
- [resources/js/components/user-info.tsx](../resources/js/components/user-info.tsx)
- [resources/js/components/user-menu-content.tsx](../resources/js/components/user-menu-content.tsx)
- [resources/js/components/nav-main.tsx](../resources/js/components/nav-main.tsx)
- [resources/js/components/nav-user.tsx](../resources/js/components/nav-user.tsx)
- [resources/js/components/nav-footer.tsx](../resources/js/components/nav-footer.tsx)

### UI Primitives Bawaan

- [resources/js/components/ui/alert.tsx](../resources/js/components/ui/alert.tsx)
- [resources/js/components/ui/avatar.tsx](../resources/js/components/ui/avatar.tsx)
- [resources/js/components/ui/checkbox.tsx](../resources/js/components/ui/checkbox.tsx)
- [resources/js/components/ui/collapsible.tsx](../resources/js/components/ui/collapsible.tsx)
- [resources/js/components/ui/dialog.tsx](../resources/js/components/ui/dialog.tsx)
- [resources/js/components/ui/dropdown-menu.tsx](../resources/js/components/ui/dropdown-menu.tsx)
- [resources/js/components/ui/icon.tsx](../resources/js/components/ui/icon.tsx)
- [resources/js/components/ui/input-otp.tsx](../resources/js/components/ui/input-otp.tsx)
- [resources/js/components/ui/label.tsx](../resources/js/components/ui/label.tsx)
- [resources/js/components/ui/navigation-menu.tsx](../resources/js/components/ui/navigation-menu.tsx)
- [resources/js/components/ui/separator.tsx](../resources/js/components/ui/separator.tsx)
- [resources/js/components/ui/sheet.tsx](../resources/js/components/ui/sheet.tsx)
- [resources/js/components/ui/skeleton.tsx](../resources/js/components/ui/skeleton.tsx)
- [resources/js/components/ui/sonner.tsx](../resources/js/components/ui/sonner.tsx)
- [resources/js/components/ui/spinner.tsx](../resources/js/components/ui/spinner.tsx)
- [resources/js/components/ui/toggle.tsx](../resources/js/components/ui/toggle.tsx)
- [resources/js/components/ui/toggle-group.tsx](../resources/js/components/ui/toggle-group.tsx)
- [resources/js/components/ui/tooltip.tsx](../resources/js/components/ui/tooltip.tsx)

## Ringkasan Cepat

- Yang sudah selesai dari fase awal sekarang adalah layout/nav dan spareparts index.
 - Spareparts: layout, summary cards, filter panel, server-bound filters, table polish, and pagination implemented.
- Setup warna sebaiknya diposisikan sebagai task fondasi terpisah supaya semua komponen UI ikut konsisten.
- Kalau mau lanjut paling aman: selesaikan `T-1` dulu, lalu baru buka `F-3` ke atas.
