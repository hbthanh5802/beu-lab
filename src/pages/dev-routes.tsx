import { lazy } from 'react'
import { Route, Routes } from 'react-router'

const DevCatalog = lazy(() => import('@/pages/dev-catalog'))
const ButtonDetail = lazy(() => import('@/pages/button-detail'))
const BadgeDetail = lazy(() => import('@/pages/badge-detail'))
const AvatarDetail = lazy(() => import('@/pages/avatar-detail'))
const CardDetail = lazy(() => import('@/pages/card-detail'))
const SkeletonDetail = lazy(() => import('@/pages/skeleton-detail'))
const PaginationDetail = lazy(() => import('@/pages/pagination-detail'))
const InputDetail = lazy(() => import('@/pages/input-detail'))
const TextareaDetail = lazy(() => import('@/pages/textarea-detail'))
const PasswordInputDetail = lazy(() => import('@/pages/password-input-detail'))
const SelectDetail = lazy(() => import('@/pages/select-detail'))
const DropdownMenuDetail = lazy(() => import('@/pages/dropdown-menu-detail'))
const CheckboxDetail = lazy(() => import('@/pages/checkbox-detail'))
const RadioGroupDetail = lazy(() => import('@/pages/radio-group-detail'))
const SwitchDetail = lazy(() => import('@/pages/switch-detail'))
const SliderDetail = lazy(() => import('@/pages/slider-detail'))
const TooltipDetail = lazy(() => import("@/pages/tooltip-detail"))
const AlertDetail = lazy(() => import('@/pages/alert-detail'))
const EmptyStateDetail = lazy(() => import('@/pages/empty-state-detail'))
const SonnerDetail = lazy(() => import('@/pages/sonner-detail'))
const DialogDetail = lazy(() => import('@/pages/dialog-detail'))
const AlertDialogDetail = lazy(() => import('@/pages/alert-dialog-detail'))
const SheetDetail = lazy(() => import('@/pages/sheet-detail'))
const PopoverDetail = lazy(() => import('@/pages/popover-detail'))
const AccordionDetail = lazy(() => import('@/pages/accordion-detail'))
const CollapsibleDetail = lazy(() => import('@/pages/collapsible-detail'))
const BreadcrumbDetail = lazy(() => import('@/pages/breadcrumb-detail'))
const TabsDetail = lazy(() => import('@/pages/tabs-detail'))
const NavigationMenuDetail = lazy(() => import('@/pages/navigation-menu-detail'))

export default function DevRoutes() {
  return (
    <Routes>
      <Route index element={<DevCatalog />} />
      <Route path="components/button" element={<ButtonDetail />} />
      <Route path="components/badge" element={<BadgeDetail />} />
      <Route path="components/avatar" element={<AvatarDetail />} />
      <Route path="components/card" element={<CardDetail />} />
      <Route path="components/skeleton" element={<SkeletonDetail />} />
      <Route path="components/pagination" element={<PaginationDetail />} />
      <Route path="components/input" element={<InputDetail />} />
      <Route path="components/password-input" element={<PasswordInputDetail />} />
      <Route path="components/textarea" element={<TextareaDetail />} />
      <Route path="components/select" element={<SelectDetail />} />
      <Route path="components/dropdown-menu" element={<DropdownMenuDetail />} />
      <Route path="components/checkbox" element={<CheckboxDetail />} />
      <Route path="components/radio-group" element={<RadioGroupDetail />} />
      <Route path="components/switch" element={<SwitchDetail />} />
      <Route path="components/slider" element={<SliderDetail />} />
      <Route path="components/tooltip" element={<TooltipDetail />} />
      <Route path="components/alert" element={<AlertDetail />} />
      <Route path="components/empty-state" element={<EmptyStateDetail />} />
      <Route path="components/sonner" element={<SonnerDetail />} />
      <Route path="components/dialog" element={<DialogDetail />} />
      <Route path="components/alert-dialog" element={<AlertDialogDetail />} />
      <Route path="components/sheet" element={<SheetDetail />} />
      <Route path="components/popover" element={<PopoverDetail />} />
      <Route path="components/accordion" element={<AccordionDetail />} />
      <Route path="components/collapsible" element={<CollapsibleDetail />} />
      <Route path="components/breadcrumb" element={<BreadcrumbDetail />} />
      <Route path="components/tabs" element={<TabsDetail />} />
      <Route path="components/navigation-menu" element={<NavigationMenuDetail />} />
    </Routes>
  )
}
