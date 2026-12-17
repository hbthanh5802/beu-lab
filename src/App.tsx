import { lazy, Suspense } from 'react'
import { Route, Routes } from 'react-router'
import DevCatalog from '@/pages/dev-catalog';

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

function App() {
  return (
    <Suspense fallback={<main className="min-h-svh bg-background" aria-busy="true" />}>
      <Routes>
        <Route path="/" element={<main className="min-h-svh bg-background" />} />
        <Route path="/dev" element={<DevCatalog />} />
        <Route path="/dev/components/button" element={<ButtonDetail />} />
        <Route path="/dev/components/badge" element={<BadgeDetail />} />
        <Route path="/dev/components/avatar" element={<AvatarDetail />} />
        <Route path="/dev/components/card" element={<CardDetail />} />
        <Route path="/dev/components/skeleton" element={<SkeletonDetail />} />
        <Route path="/dev/components/pagination" element={<PaginationDetail />} />
        <Route path="/dev/components/input" element={<InputDetail />} />
        <Route path="/dev/components/password-input" element={<PasswordInputDetail />} />
        <Route path="/dev/components/textarea" element={<TextareaDetail />} />
        <Route path="/dev/components/select" element={<SelectDetail />} />
        <Route path="/dev/components/dropdown-menu" element={<DropdownMenuDetail />} />
        <Route path="/dev/components/checkbox" element={<CheckboxDetail />} />
        <Route path="/dev/components/radio-group" element={<RadioGroupDetail />} />
        <Route path="/dev/components/switch" element={<SwitchDetail />} />
        <Route path="/dev/components/slider" element={<SliderDetail />} />
        <Route path="/dev/components/alert" element={<AlertDetail />} />
        <Route path="/dev/components/empty-state" element={<EmptyStateDetail />} />
        <Route path="/dev/components/sonner" element={<SonnerDetail />} />
        <Route path="/dev/components/dialog" element={<DialogDetail />} />
        <Route path="/dev/components/alert-dialog" element={<AlertDialogDetail />} />
        <Route path="/dev/components/sheet" element={<SheetDetail />} />
        <Route path="/dev/components/popover" element={<PopoverDetail />} />
        <Route path="/dev/components/accordion" element={<AccordionDetail />} />
        <Route path="/dev/components/collapsible" element={<CollapsibleDetail />} />
        <Route path="/dev/components/breadcrumb" element={<BreadcrumbDetail />} />
        <Route path="/dev/components/tabs" element={<TabsDetail />} />
        <Route path="/dev/components/navigation-menu" element={<NavigationMenuDetail />} />
        <Route path="*" element={<main className="min-h-svh bg-background" />} />
      </Routes>
    </Suspense>
  )
}

export default App;
