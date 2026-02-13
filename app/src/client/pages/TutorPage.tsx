import React, { useState, useEffect, useRef } from 'react'
import { Link, useParams } from 'wasp/client/router'
import { useQuery, getCourse, getTutorProfile, generateTutorResponse } from 'wasp/client/operations'

export default function TutorPage() {
  const { courseId } = useParams()
  const { data: course, isLoading: isCourseLoading } = useQuery(getCourse, { id: parseInt(courseId) })
  const { data: tutorProfile } = useQuery(getTutorProfile)

  const [messages, setMessages] = useState<{role: 'user' | 'assistant', text: string}[]>([])
  const [inputText, setInputText] = useState('')
  const [isListening, setIsListening] = useState(false)
  const [isSpeaking, setIsSpeaking] = useState(false)

  const recognitionRef = useRef<any>(null)

  useEffect(() => {
    // Initialize speech recognition
    const SpeechRecognition = (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition
    if (SpeechRecognition) {
      recognitionRef.current = new SpeechRecognition()
      recognitionRef.current.continuous = false
      recognitionRef.current.lang = 'en-US'

      recognitionRef.current.onresult = (event: any) => {
        const transcript = event.results[0][0].transcript
        setInputText(transcript)
        handleSend(transcript)
      }

      recognitionRef.current.onend = () => {
        setIsListening(false)
      }
    }
  }, [])

  const speak = (text: string) => {
    if ('speechSynthesis' in window) {
      setIsSpeaking(true)
      const utterance = new SpeechSynthesisUtterance(text)
      // Attempt to pick a female voice if available to simulate "Mom"
      const voices = window.speechSynthesis.getVoices()
      const femaleVoice = voices.find(v => v.name.includes('Female') || v.name.includes('Samantha') || v.name.includes('Google US English'))
      if (femaleVoice) utterance.voice = femaleVoice

      utterance.onend = () => setIsSpeaking(false)
      window.speechSynthesis.speak(utterance)
    }
  }

  const handleSend = async (text: string) => {
    if (!text.trim()) return

    // Add user message
    const newMessages = [...messages, { role: 'user', text }] as any
    setMessages(newMessages)
    setInputText('')

    // Call AI Action
    try {
      const response = await generateTutorResponse({
        message: text,
        history: newMessages
      })

      setMessages([...newMessages, { role: 'assistant', text: response }])
      speak(response)
    } catch (err) {
      console.error("Error getting response:", err)
    }
  }

  const toggleListening = () => {
    if (isListening) {
      recognitionRef.current?.stop()
      setIsListening(false)
    } else {
      recognitionRef.current?.start()
      setIsListening(true)
    }
  }

  if (isCourseLoading) return <div>Loading Course...</div>
  if (!course) return <div>Course not found</div>

  return (
    <div className="flex flex-col h-screen bg-gray-100">
      {/* Header */}
      <header className="bg-white shadow p-4 flex items-center justify-between z-10">
        <div className="flex items-center">
          <Link to="/" className="text-gray-500 hover:text-gray-700 mr-4">
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M10 19l-7-7m0 0l7-7m-7 7h18"></path></svg>
          </Link>
          <h1 className="text-xl font-bold">{course.title}</h1>
        </div>
        <div className="flex items-center space-x-2">
            <span className="text-sm font-semibold text-purple-700">Tutor Mode</span>
        </div>
      </header>

      {/* Main Content Area */}
      <div className="flex-1 overflow-hidden flex flex-col md:flex-row">

        {/* Visual Tutor Area (Left/Top) */}
        <div className="flex-1 bg-gray-800 relative flex items-center justify-center p-4">
          <div className="text-center">
            {tutorProfile?.photoData ? (
                <div className="relative inline-block">
                    <img
                        src={tutorProfile.photoData}
                        alt="Mom Tutor"
                        className={`w-48 h-48 md:w-64 md:h-64 rounded-full object-cover border-4 ${isSpeaking ? 'border-green-400 shadow-[0_0_20px_rgba(74,222,128,0.5)]' : 'border-gray-500'}`}
                    />
                    {isSpeaking && <div className="absolute -bottom-2 left-1/2 transform -translate-x-1/2 bg-green-500 text-white text-xs px-2 py-1 rounded-full animate-pulse">Speaking</div>}
                </div>
            ) : (
                <div className={`w-48 h-48 md:w-64 md:h-64 rounded-full bg-gray-600 flex items-center justify-center border-4 ${isSpeaking ? 'border-green-400' : 'border-gray-500'}`}>
                    <span className="text-white text-4xl">👩‍🏫</span>
                </div>
            )}
            <h2 className="text-white mt-4 text-xl font-medium">{tutorProfile?.name || "Mom Tutor"}</h2>
            <p className="text-gray-400 text-sm">AI Powered • {isListening ? "Listening..." : "Ready"}</p>
          </div>
        </div>

        {/* Chat / Interaction Area (Right/Bottom) */}
        <div className="flex-1 flex flex-col bg-white border-l border-gray-200">
          <div className="flex-1 overflow-y-auto p-4 space-y-4">
            {messages.length === 0 && (
                <div className="text-center text-gray-400 mt-10">
                    <p>Start the conversation by saying hello!</p>
                </div>
            )}
            {messages.map((msg, idx) => (
              <div key={idx} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                <div className={`max-w-[80%] rounded-lg px-4 py-2 ${
                  msg.role === 'user'
                    ? 'bg-blue-600 text-white rounded-br-none'
                    : 'bg-gray-200 text-gray-800 rounded-bl-none'
                }`}>
                  {msg.text}
                </div>
              </div>
            ))}
          </div>

          <div className="p-4 border-t border-gray-200 bg-gray-50">
            <div className="flex space-x-2">
              <button
                onClick={toggleListening}
                className={`p-3 rounded-full transition-colors ${
                    isListening ? 'bg-red-500 text-white animate-pulse' : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
                }`}
                title={isListening ? "Stop Listening" : "Start Listening"}
              >
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 11a7 7 0 01-7 7m0 0a7 7 0 01-7-7m7 7v4m0 0H8m4 0h4m-4-8a3 3 0 01-3-3V5a3 3 0 116 0v6a3 3 0 01-3 3z"></path></svg>
              </button>

              <input
                type="text"
                value={inputText}
                onChange={(e) => setInputText(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && handleSend(inputText)}
                placeholder="Type your answer..."
                className="flex-1 border border-gray-300 rounded-lg px-4 focus:outline-none focus:ring-2 focus:ring-blue-500"
              />

              <button
                onClick={() => handleSend(inputText)}
                className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700"
              >
                Send
              </button>
            </div>
          </div>
        </div>

      </div>
    </div>
  )
}
