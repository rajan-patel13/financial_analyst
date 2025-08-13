import React from 'react'
import { Routes, Route } from 'react-router-dom'
import Landingpage from './components/Landingpage'
import UploadSummarize from './components/UploadSummarize'

const App = () => {
  return (
    <div>
      <Routes>
        <Route path="/" element={<Landingpage />} />
        <Route path="/summarize" element={<UploadSummarize />} />
      </Routes>
    </div>
  )
}

export default App