import React, { useState } from 'react'
import { createCourseFromOER } from 'wasp/client/operations'
import { Link } from 'wasp/client/router'

const SOURCES = [
  { id: 'openstax', name: 'OpenStax' },
  { id: 'khan', name: 'Khan Academy' },
  { id: 'wikipedia', name: 'Wikipedia' },
  { id: 'ck12', name: 'CK-12' },
]

export default function AdminPage() {
  const [selectedSource, setSelectedSource] = useState(SOURCES[0].id)
  const [topic, setTopic] = useState('')
  const [isGenerating, setIsGenerating] = useState(false)
  const [message, setMessage] = useState('')

  const handleGenerate = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!topic) return

    setIsGenerating(true)
    setMessage('')
    try {
      await createCourseFromOER({ source: selectedSource, topic })
      setMessage('Course generated successfully!')
      setTopic('')
    } catch (err: any) {
      setMessage(`Error: ${err.message}`)
    } finally {
      setIsGenerating(false)
    }
  }

  return (
    <div className="p-4 max-w-2xl mx-auto">
      <Link to="/" className="text-blue-600 hover:underline mb-4 inline-block">&larr; Back to Dashboard</Link>
      <h1 className="text-3xl font-bold mb-6">Course Creator</h1>

      <div className="bg-white p-6 rounded shadow border">
        <h2 className="text-xl font-semibold mb-4">Generate from OER</h2>
        <form onSubmit={handleGenerate} className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700">Source</label>
            <select
              value={selectedSource}
              onChange={(e) => setSelectedSource(e.target.value)}
              className="mt-1 block w-full border-gray-300 rounded-md shadow-sm focus:ring-blue-500 focus:border-blue-500 p-2 border"
            >
              {SOURCES.map(source => (
                <option key={source.id} value={source.name}>{source.name}</option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700">Topic</label>
            <input
              type="text"
              value={topic}
              onChange={(e) => setTopic(e.target.value)}
              placeholder="e.g. Algebra, Photosynthesis, Ancient Rome"
              className="mt-1 block w-full border-gray-300 rounded-md shadow-sm focus:ring-blue-500 focus:border-blue-500 p-2 border"
            />
          </div>

          <button
            type="submit"
            disabled={isGenerating || !topic}
            className="w-full bg-blue-600 text-white py-2 px-4 rounded hover:bg-blue-700 disabled:bg-blue-300"
          >
            {isGenerating ? 'Generating...' : 'Generate Course'}
          </button>
        </form>
        {message && (
          <div className={`mt-4 p-2 rounded ${message.includes('Error') ? 'bg-red-100 text-red-700' : 'bg-green-100 text-green-700'}`}>
            {message}
          </div>
        )}
      </div>
    </div>
  )
}
