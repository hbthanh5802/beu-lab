import { Route, Routes } from 'react-router'
import DevCatalog from '@/pages/dev-catalog';
import ButtonDetail from '@/pages/button-detail';
import InputDetail from '@/pages/input-detail';
import TextareaDetail from '@/pages/textarea-detail';
import PasswordInputDetail from '@/pages/password-input-detail';
import SelectDetail from '@/pages/select-detail';
import DropdownMenuDetail from '@/pages/dropdown-menu-detail';

function App() {
  return (
    <Routes>
      <Route path="/" element={<main className="min-h-svh bg-background" />} />
      <Route path="/dev" element={<DevCatalog />} />
      <Route path="/dev/components/button" element={<ButtonDetail />} />
      <Route path="/dev/components/input" element={<InputDetail />} />
      <Route path="/dev/components/password-input" element={<PasswordInputDetail />} />
      <Route path="/dev/components/textarea" element={<TextareaDetail />} />
      <Route path="/dev/components/select" element={<SelectDetail />} />
      <Route path="/dev/components/dropdown-menu" element={<DropdownMenuDetail />} />
      <Route path="*" element={<main className="min-h-svh bg-background" />} />
    </Routes>
  )
}

export default App;
