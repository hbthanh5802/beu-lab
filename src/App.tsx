import DevCatalog from '@/pages/dev-catalog';

function App() {
  return /^\/dev\/?$/.test(window.location.pathname) ? (
    <DevCatalog />
  ) : (
    <main className="min-h-svh bg-background" />
  );
}

export default App;
