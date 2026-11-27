
<script setup>
import { ref, onMounted } from 'vue'
import { useManagementStore } from '../stores/managementStore'

const store = useManagementStore()

const form = ref({
  studentId: '',
  courseId: ''
})

const selectedCourse = ref('')
const message = ref('')
const messageType = ref('success')

onMounted(async () => {
  await Promise.all([
    store.fetchStudents(),
    store.fetchCourses(),
    store.fetchEnrollments()
  ])
})

async function handleAddEnrollment() {
  message.value = ''

  try {
    await store.addEnrollment({
      studentId: form.value.studentId,
      courseId: form.value.courseId
    })

    message.value = 'Student enrolled successfully!'
    messageType.value = 'success'

    form.value = {
      studentId: '',
      courseId: ''
    }
  } catch (error) {
    message.value = error.message
    messageType.value = 'error'
  }
}

async function handleFilter() {
  await store.fetchEnrollments(selectedCourse.value)
}

async function clearFilter() {
  selectedCourse.value = ''
  await store.fetchEnrollments()
}

async function handleDeleteEnrollment(id) {
  if (!confirm('Are you sure you want to remove this enrollment?')) {
    return
  }

  try {
    await store.deleteEnrollment(id)
    message.value = 'Enrollment deleted successfully!'
    messageType.value = 'success'
  } catch (error) {
    message.value = error.message
    messageType.value = 'error'
  }
}
</script>

<template>
  <section class="page">
    <div class="page-heading">
      <h2>Enrollment Management</h2>
      <p>Enroll students in courses and manage course registrations.</p>
    </div>

    <div class="panel">
      <h3>Enroll a Student</h3>

      <form @submit.prevent="handleAddEnrollment">
        <div class="form-grid">
          <div class="form-group">
            <label for="student">Select Student</label>
            <select
              id="student"
              v-model="form.studentId"
              required
            >
              <option value="" disabled>Choose a student</option>

              <option
                v-for="student in store.students"
                :key="student._id"
                :value="student._id"
              >
                {{ student.name }} ({{ student.studentId }})
              </option>
            </select>
          </div>

          <div class="form-group">
            <label for="course">Select Course</label>
            <select
              id="course"
              v-model="form.courseId"
              required
            >
              <option value="" disabled>Choose a course</option>

              <option
                v-for="course in store.courses"
                :key="course._id"
                :value="course._id"
              >
                {{ course.courseId }} - {{ course.name }}
              </option>
            </select>
          </div>
        </div>

        <button
          type="submit"
          :disabled="store.loading || !store.students.length || !store.courses.length"
        >
          Enroll Student
        </button>

        <p v-if="!store.students.length || !store.courses.length">
          Add at least one student and one course before creating an enrollment.
        </p>
      </form>
    </div>

    <div v-if="message" :class="['message', messageType]">
      {{ message }}
    </div>

    <div v-if="store.error" class="message error">
      {{ store.error }}
    </div>

    <div class="panel">
      <h3>Filter Enrollments by Course</h3>

      <div class="search-form">
        <select v-model="selectedCourse">
          <option value="">All Courses</option>

          <option
            v-for="course in store.courses"
            :key="course._id"
            :value="course._id"
          >
            {{ course.courseId }} - {{ course.name }}
          </option>
        </select>

        <button type="button" @click="handleFilter">
          Filter
        </button>

        <button
          type="button"
          class="secondary-button"
          @click="clearFilter"
        >
          Clear
        </button>
      </div>
    </div>

    <div class="panel">
      <div class="table-heading">
        <h3>Enrollment Records</h3>
        <span>{{ store.enrollments.length }} enrollments</span>
      </div>

      <p v-if="store.loading">Loading enrollments...</p>

      <p v-else-if="store.enrollments.length === 0">
        No enrollments found.
      </p>

      <div v-else class="table-container">
        <table>
          <thead>
            <tr>
              <th>Student Name</th>
              <th>Student ID</th>
              <th>Course ID</th>
              <th>Course Name</th>
              <th>Action</th>
            </tr>
          </thead>

          <tbody>
            <tr
              v-for="enrollment in store.enrollments"
              :key="enrollment._id"
            >
              <td>{{ enrollment.student?.name || 'Student unavailable' }}</td>
              <td>{{ enrollment.student?.studentId || 'N/A' }}</td>
              <td>{{ enrollment.course?.courseId || 'N/A' }}</td>
              <td>{{ enrollment.course?.name || 'Course unavailable' }}</td>
              <td>
                <button
                  class="delete-button"
                  @click="handleDeleteEnrollment(enrollment._id)"
                >
                  Remove
                </button>
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  </section>
</template>
