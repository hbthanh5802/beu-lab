import DevCatalog from '@/pages/dev-catalog';
import ButtonDetail from '@/pages/button-detail';

function App() {
  const path = window.location.pathname.replace(/\/$/, '')

  if (path === '/dev/components/button') return <ButtonDetail />
  if (path === '/dev') return <DevCatalog />
  return <main className="min-h-svh bg-background" />
}

export default App;
