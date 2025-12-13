import React, { useState, useEffect } from 'react'
import { useQuery, getTutorProfile, updateTutorProfile } from 'wasp/client/operations'
import { Link } from 'wasp/client/router'

export default function ProfilePage() {
  const { data: profile, isLoading } = useQuery(getTutorProfile)
  const [name, setName] = useState('')
  const [photoData, setPhotoData] = useState<string | null>(null)
  const [voiceData, setVoiceData] = useState<string | null>(null)
  const [isSaving, setIsSaving] = useState(false)

  useEffect(() => {
    if (profile) {
      setName(profile.name)
      setPhotoData(profile.photoData)
      setVoiceData(profile.voiceData)
    }
  }, [profile])

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>, type: 'photo' | 'voice') => {
    const file = e.target.files?.[0]
    if (file) {
      const reader = new FileReader()
      reader.onloadend = () => {
        if (type === 'photo') setPhotoData(reader.result as string)
        if (type === 'voice') setVoiceData(reader.result as string) // Ideally just metadata or upload to cloud for voice
      }
      reader.readAsDataURL(file)
    }
  }

  const handleSave = async () => {
    setIsSaving(true)
    try {
      await updateTutorProfile({
        name,
        photoData: photoData || undefined,
        voiceData: voiceData || undefined
      })
      alert('Profile updated!')
    } catch (e) {
      alert('Error updating profile')
    } finally {
      setIsSaving(false)
    }
  }

  if (isLoading) return <div>Loading...</div>

  return (
    <div className="p-4 max-w-2xl mx-auto">
      <Link to="/" className="text-blue-600 hover:underline mb-4 inline-block">&larr; Back to Dashboard</Link>
      <h1 className="text-3xl font-bold mb-6">Tutor Configuration</h1>

      <div className="bg-white p-6 rounded shadow border space-y-6">
        <div>
          <label className="block text-sm font-medium text-gray-700">Tutor Name (e.g. Mom)</label>
          <input
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            className="mt-1 block w-full border-gray-300 rounded-md shadow-sm focus:ring-purple-500 focus:border-purple-500 p-2 border"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700">Mom's Photo</label>
          <div className="flex items-center space-x-4 mt-2">
            {photoData && (
              <img src={photoData} alt="Tutor" className="w-20 h-20 rounded-full object-cover border" />
            )}
            <input
              type="file"
              accept="image/*"
              onChange={(e) => handleFileChange(e, 'photo')}
              className="block w-full text-sm text-gray-500 file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0 file:text-sm file:font-semibold file:bg-purple-50 file:text-purple-700 hover:file:bg-purple-100"
            />
          </div>
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700">Mom's Voice Sample (Cloning Source)</label>
          <div className="mt-2">
             <input
              type="file"
              accept="audio/*"
              onChange={(e) => handleFileChange(e, 'voice')}
              className="block w-full text-sm text-gray-500 file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0 file:text-sm file:font-semibold file:bg-purple-50 file:text-purple-700 hover:file:bg-purple-100"
            />
            {voiceData && <p className="text-xs text-green-600 mt-1">Voice sample loaded.</p>}
          </div>
        </div>

        <button
          onClick={handleSave}
          disabled={isSaving}
          className="w-full bg-purple-600 text-white py-2 px-4 rounded hover:bg-purple-700 disabled:bg-purple-300"
        >
          {isSaving ? 'Saving...' : 'Save Configuration'}
        </button>
      </div>
    </div>
  )
}
