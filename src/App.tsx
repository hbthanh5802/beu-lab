import { lazy, Suspense } from 'react'
import { Route, Routes } from 'react-router'

const ImageAnnotator = lazy(() => import('@/pages/image-annotator'))
const MediaDownloader = lazy(() => import('@/pages/media-downloader'))
const ToolsHome = lazy(() => import('@/pages/tools-home'))
const DevRoutes = import.meta.env.DEV ? lazy(() => import('@/pages/dev-routes')) : null

function App() {
  return (
    <Suspense fallback={<main className="min-h-svh bg-background" aria-busy="true" />}>
      <Routes>
        <Route path="/" element={<ToolsHome />} />
        <Route path="/tools/image-annotator" element={<ImageAnnotator />} />
        <Route path="/tools/media-downloader" element={<MediaDownloader />} />
        {DevRoutes && <Route path="/dev/*" element={<DevRoutes />} />}
        <Route path="*" element={<main className="min-h-svh bg-background" />} />
      </Routes>
    </Suspense>
  )
}

export default App;
