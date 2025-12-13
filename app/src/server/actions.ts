import { type GenerateTutorResponse, type CreateCourseFromOER, type UpdateTutorProfile } from 'wasp/server/operations'
import { HttpError } from 'wasp/server'
// In a real app, we would import OpenAI SDK
// import OpenAI from 'openai'

export const generateTutorResponse: GenerateTutorResponse<{ message: string; history: any[] }, string> = async ({ message, history }, context) => {
  if (!context.user) {
    throw new HttpError(401)
  }

  // Mock OpenAI response for MVP
  // const openai = new OpenAI({ apiKey: process.env.OPENAI_API_KEY })

  // Simple logic to mimic a tutor
  console.log(`User says: ${message}`)

  if (message.toLowerCase().includes("hello")) {
    return "Hello! I am your AI Tutor Mom. How can I help you learn today?"
  }

  if (message.toLowerCase().includes("math")) {
    return "Mathematics is fun! Let's start with simple addition. What is 2 + 2?"
  }

  return `That's interesting! You said "${message}". Let's explore that further.`
}

export const createCourseFromOER: CreateCourseFromOER<{ source: string, topic: string }, void> = async ({ source, topic }, context) => {
  if (!context.user) {
    throw new HttpError(401)
  }

  // Mocking OER ingestion
  const newCourse = await context.entities.Course.create({
    data: {
      title: `Learn ${topic} with ${source}`,
      description: `A generated course based on ${topic} from ${source}`,
      source: source,
      userId: context.user.id,
      lessons: {
        create: [
          { title: "Introduction", content: `Welcome to ${topic}. This content is derived from ${source}.` },
          { title: "Chapter 1", content: "Basic concepts..." },
          { title: "Chapter 2", content: "Advanced topics..." }
        ]
      }
    }
  })
}

export const updateTutorProfile: UpdateTutorProfile<{ name: string; photoData?: string; voiceData?: string }, void> = async ({ name, photoData, voiceData }, context) => {
  if (!context.user) {
    throw new HttpError(401)
  }

  await context.entities.TutorProfile.upsert({
    where: { userId: context.user.id },
    create: {
      userId: context.user.id,
      name,
      photoData,
      voiceData
    },
    update: {
      name,
      photoData,
      voiceData
    }
  })
}
