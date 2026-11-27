
import { defineStore } from 'pinia'
import { ref } from 'vue'

const API_URL = 'http://localhost:3000/api'

async function apiRequest(endpoint, options = {}) {
  const response = await fetch(`${API_URL}${endpoint}`, {
    ...options,
    headers: {
      ...(options.body ? { 'Content-Type': 'application/json' } : {}),
      ...options.headers
    }
  })

  const data = await response.json().catch(() => ({}))

  if (!response.ok) {
    throw new Error(data.error || 'Something went wrong.')
  }

  return data
}

export const useManagementStore = defineStore('management', () => {
  const students = ref([])
  const courses = ref([])
  const enrollments = ref([])
  const loading = ref(false)
  const error = ref('')

  // Students
  async function fetchStudents(search = '') {
    loading.value = true
    error.value = ''

    try {
      const query = search
        ? `?name=${encodeURIComponent(search)}`
        : ''

      students.value = await apiRequest(`/students${query}`)
    } catch (err) {
      error.value = err.message
    } finally {
      loading.value = false
    }
  }

  async function addStudent(studentData) {
    const student = await apiRequest('/students', {
      method: 'POST',
      body: JSON.stringify(studentData)
    })

    await fetchStudents()
    return student
  }

  async function deleteStudent(id) {
    await apiRequest(`/students/${id}`, {
      method: 'DELETE'
    })

    await fetchStudents()
    await fetchEnrollments()
  }

  // Courses
  async function fetchCourses() {
    loading.value = true
    error.value = ''

    try {
      courses.value = await apiRequest('/courses')
    } catch (err) {
      error.value = err.message
    } finally {
      loading.value = false
    }
  }

  async function addCourse(courseData) {
    const course = await apiRequest('/courses', {
      method: 'POST',
      body: JSON.stringify(courseData)
    })

    await fetchCourses()
    return course
  }

  async function deleteCourse(id) {
    await apiRequest(`/courses/${id}`, {
      method: 'DELETE'
    })

    await fetchCourses()
    await fetchEnrollments()
  }

  // Enrollments
  async function fetchEnrollments(courseId = '') {
    loading.value = true
    error.value = ''

    try {
      const query = courseId
        ? `?courseId=${encodeURIComponent(courseId)}`
        : ''

      enrollments.value = await apiRequest(`/enrollments${query}`)
    } catch (err) {
      error.value = err.message
    } finally {
      loading.value = false
    }
  }

  async function addEnrollment(enrollmentData) {
    const enrollment = await apiRequest('/enrollments', {
      method: 'POST',
      body: JSON.stringify(enrollmentData)
    })

    await fetchEnrollments()
    return enrollment
  }

  async function deleteEnrollment(id) {
    await apiRequest(`/enrollments/${id}`, {
      method: 'DELETE'
    })

    await fetchEnrollments()
  }

  return {
    students,
    courses,
    enrollments,
    loading,
    error,
    fetchStudents,
    addStudent,
    deleteStudent,
    fetchCourses,
    addCourse,
    deleteCourse,
    fetchEnrollments,
    addEnrollment,
    deleteEnrollment
  }
})
