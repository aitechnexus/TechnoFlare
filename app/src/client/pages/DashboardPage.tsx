import React from 'react'
import { Link } from 'wasp/client/router'
import { useQuery, getCourses } from 'wasp/client/operations'
import { logout } from 'wasp/client/auth'

export default function DashboardPage() {
  const { data: courses, isLoading, error } = useQuery(getCourses)

  return (
    <div className="p-4 max-w-6xl mx-auto">
      <header className="flex justify-between items-center mb-8">
        <h1 className="text-3xl font-bold">MomTeach Dashboard</h1>
        <div className="space-x-4">
          <Link to="/profile" className="text-blue-600 hover:underline">Profile</Link>
          <Link to="/admin" className="text-blue-600 hover:underline">Admin (Create Course)</Link>
          <button onClick={logout} className="text-red-600 hover:underline">Logout</button>
        </div>
      </header>

      {isLoading && <p>Loading courses...</p>}
      {error && <p className="text-red-500">Error loading courses: {error.message}</p>}

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {courses && courses.length > 0 ? (
          courses.map((course: any) => (
            <div key={course.id} className="border rounded-lg p-6 shadow-sm hover:shadow-md transition">
              <h2 className="text-xl font-semibold mb-2">{course.title}</h2>
              <p className="text-gray-600 mb-4">{course.description}</p>
              <div className="flex justify-between items-center">
                <span className="text-sm text-gray-500">{course.source}</span>
                <Link
                  to={`/tutor/${course.id}`}
                  className="bg-green-600 text-white px-4 py-2 rounded hover:bg-green-700"
                >
                  Start Learning
                </Link>
              </div>
            </div>
          ))
        ) : (
          <div className="col-span-full text-center py-10 bg-gray-50 rounded">
            <p className="text-gray-500">No courses found. Go to Admin to generate some!</p>
            <Link to="/admin" className="mt-4 inline-block bg-blue-600 text-white px-4 py-2 rounded">
              Go to Course Creator
            </Link>
          </div>
        )}
      </div>
    </div>
  )
}
