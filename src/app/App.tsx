import { BrowserRouter, Navigate, Route, Routes } from 'react-router'
import { SoundProvider } from '../context/SoundProvider'
import { CoverPage } from '../pages/CoverPage'
import { FlowHomePage } from '../pages/FlowHomePage'
import { TopicSelectionPage } from '../pages/TopicSelectionPage'

export function App() {
  return (
    <SoundProvider>
      <BrowserRouter>
        <Routes>
          <Route index element={<CoverPage />} />
          <Route path="flow" element={<FlowHomePage />} />
          <Route
            path="flow/:categoryId/topics"
            element={<TopicSelectionPage />}
          />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </BrowserRouter>
    </SoundProvider>
  )
}
