import { BrowserRouter, Navigate, Route, Routes } from 'react-router'
import { SoundProvider } from '../context/SoundProvider'
import { CoverPage } from '../pages/CoverPage'
import { FlowHomePage } from '../pages/FlowHomePage'
import { PrepPage } from '../pages/PrepPage'
import { TopicRevealPage } from '../pages/TopicRevealPage'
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
          <Route
            path="flow/:categoryId/topics/:topicIndex/reveal"
            element={<TopicRevealPage />}
          />
          <Route
            path="flow/:categoryId/topics/:topicIndex/prep"
            element={<PrepPage />}
          />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </BrowserRouter>
    </SoundProvider>
  )
}
