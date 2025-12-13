import { type GetCourses, type GetTutorProfile, type GetCourse } from 'wasp/server/operations'
import { HttpError } from 'wasp/server'

export const getCourses: GetCourses<void, any[]> = async (args, context) => {
  if (!context.user) {
    throw new HttpError(401)
  }
  return context.entities.Course.findMany({
    where: { userId: context.user.id },
    include: { lessons: true }
  })
}

export const getTutorProfile: GetTutorProfile<void, any> = async (args, context) => {
  if (!context.user) {
    throw new HttpError(401)
  }
  return context.entities.TutorProfile.findUnique({
    where: { userId: context.user.id }
  })
}

export const getCourse: GetCourse<{ id: number }, any> = async ({ id }, context) => {
  if (!context.user) {
    throw new HttpError(401)
  }
  return context.entities.Course.findUnique({
    where: { id },
    include: { lessons: true }
  })
}
