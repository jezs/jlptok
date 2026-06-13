import { BrowserRouter, Routes, Route } from 'react-router-dom'
import { Layout } from './components/layout/Layout'
import { Home } from './pages/Home'
import { Library } from './pages/Library'
import { Create } from './pages/Create'
import { Editor } from './pages/Editor'
import { Projects } from './pages/Projects'
import { Settings } from './pages/Settings'

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        {/* Full-screen editor — no bottom nav */}
        <Route path="/editor/:id" element={<Editor />} />
        <Route path="/create" element={<Create />} />

        {/* Main app shell with bottom nav */}
        <Route element={<Layout />}>
          <Route path="/" element={<Home />} />
          <Route path="/library" element={<Library />} />
          <Route path="/projects" element={<Projects />} />
          <Route path="/settings" element={<Settings />} />
        </Route>
      </Routes>
    </BrowserRouter>
  )
}
