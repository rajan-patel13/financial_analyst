import React, { useState } from 'react'
import Navbar from './Navbar'
import axios from 'axios'

const ACCEPTED_TYPES = [
  'application/pdf',
  'application/vnd.openxmlformats-officedocument.wordprocessingml.document', // docx
  'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet', // xlsx
  'application/vnd.ms-excel', // xls
]

const UploadSummarize = () => {
  const [file, setFile] = useState(null)
  const [summary, setSummary] = useState('')
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState('')

  const handleFileChange = (event) => {
    const selectedFile = event.target.files?.[0]
    if (!selectedFile) return

    // Validate by extension and MIME. Some browsers may not set proper MIME for xls.
    const isAcceptedMime = ACCEPTED_TYPES.includes(selectedFile.type)
    const isAcceptedExt = /\.(pdf|docx|xlsx|xls)$/i.test(selectedFile.name)

    if (!isAcceptedMime && !isAcceptedExt) {
      setError('Unsupported file type. Please upload a PDF, DOCX, XLSX, or XLS.')
      setFile(null)
      return
    }

    setError('')
    setSummary('')
    setFile(selectedFile)
  }

  const handleSubmit = async (event) => {
    event.preventDefault()
    if (!file) {
      setError('Please select a file first.')
      return
    }
    try {
      setIsLoading(true)
      setError('')
      setSummary('')

      const formData = new FormData()
      formData.append('file', file)

      const response = await axios.post('http://localhost:3001/api/summarize', formData, {
        headers: { 'Content-Type': 'multipart/form-data' },
      })

      setSummary(response.data?.summary || 'No summary returned.')
    } catch (err) {
      setError(err?.response?.data?.message || 'Failed to summarize the file.')
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-r from-purple-900 via-blue-900 to-gray-900 text-white">
      <Navbar />
      <div className="max-w-3xl mx-auto px-6 mt-10">
        <h2 className="text-3xl font-bold mb-2">Upload a document to summarize</h2>
        <p className="text-gray-300 mb-6">Supported: PDF, DOCX, XLSX, XLS</p>

        <form onSubmit={handleSubmit} className="bg-gray-800/40 rounded-xl p-6 border border-gray-700">
          <div className="flex flex-col sm:flex-row sm:items-center sm:space-x-4">
            <input
              type="file"
              accept=".pdf,.docx,.xlsx,.xls"
              onChange={handleFileChange}
              className="block w-full text-gray-300 file:mr-4 file:py-2 file:px-4 file:rounded-md file:border-0 file:text-sm file:font-semibold file:bg-lime-400 file:text-black hover:file:bg-lime-300"
            />
            <button
              type="submit"
              disabled={!file || isLoading}
              className="mt-4 sm:mt-0 bg-lime-400 text-black font-medium px-6 py-2 rounded-md hover:bg-lime-300 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {isLoading ? 'Summarizing…' : 'Upload & Summarize'}
            </button>
          </div>
          {file && (
            <p className="mt-3 text-sm text-gray-400">Selected: {file.name}</p>
          )}
          {error && (
            <p className="mt-3 text-sm text-red-400">{error}</p>
          )}
        </form>

        {summary && (
          <div className="mt-8 bg-gray-800/40 rounded-xl p-6 border border-gray-700">
            <h3 className="text-2xl font-semibold mb-2">Summary</h3>
            <p className="text-gray-200 whitespace-pre-wrap leading-relaxed">{summary}</p>
          </div>
        )}
      </div>
    </div>
  )
}

export default UploadSummarize