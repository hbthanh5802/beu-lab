import { Route, Routes } from 'react-router'
import DevCatalog from '@/pages/dev-catalog';
import ButtonDetail from '@/pages/button-detail';

function App() {
  return (
    <Routes>
      <Route path="/" element={<main className="min-h-svh bg-background" />} />
      <Route path="/dev" element={<DevCatalog />} />
      <Route path="/dev/components/button" element={<ButtonDetail />} />
      <Route path="*" element={<main className="min-h-svh bg-background" />} />
    </Routes>
  )
}

export default App;
