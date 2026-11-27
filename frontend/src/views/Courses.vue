
<script setup>
import { ref, onMounted } from 'vue'
import { useManagementStore } from '../stores/managementStore'

const store = useManagementStore()

const form = ref({
  courseId: '',
  name: ''
})

const message = ref('')
const messageType = ref('success')

onMounted(() => {
  store.fetchCourses()
})

async function handleAddCourse() {
  message.value = ''

  try {
    await store.addCourse({
      courseId: form.value.courseId.trim(),
      name: form.value.name.trim()
    })

    message.value = 'Course added successfully!'
    messageType.value = 'success'

    form.value = {
      courseId: '',
      name: ''
    }
  } catch (error) {
    message.value = error.message
    messageType.value = 'error'
  }
}

async function handleDeleteCourse(id) {
  if (!confirm('Are you sure you want to delete this course?')) {
    return
  }

  try {
    await store.deleteCourse(id)
    message.value = 'Course deleted successfully!'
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
      <h2>Course Management</h2>
      <p>Add, view, and manage available courses.</p>
    </div>

    <div class="panel">
      <h3>Add New Course</h3>

      <form @submit.prevent="handleAddCourse">
        <div class="form-grid">
          <div class="form-group">
            <label for="courseId">Course ID</label>
            <input
              id="courseId"
              v-model="form.courseId"
              type="text"
              placeholder="Example: CIS3339"
              required
            />
          </div>

          <div class="form-group">
            <label for="courseName">Course Name</label>
            <input
              id="courseName"
              v-model="form.name"
              type="text"
              placeholder="Enter course name"
              required
            />
          </div>
        </div>

        <button type="submit" :disabled="store.loading">
          Add Course
        </button>
      </form>
    </div>

    <div v-if="message" :class="['message', messageType]">
      {{ message }}
    </div>

    <div v-if="store.error" class="message error">
      {{ store.error }}
    </div>

    <div class="panel">
      <div class="table-heading">
        <h3>Available Courses</h3>
        <span>{{ store.courses.length }} courses</span>
      </div>

      <p v-if="store.loading">Loading courses...</p>

      <p v-else-if="store.courses.length === 0">
        No courses found. Add a course to get started.
      </p>

      <div v-else class="table-container">
        <table>
          <thead>
            <tr>
              <th>Course ID</th>
              <th>Course Name</th>
              <th>Action</th>
            </tr>
          </thead>

          <tbody>
            <tr v-for="course in store.courses" :key="course._id">
              <td>{{ course.courseId }}</td>
              <td>{{ course.name }}</td>
              <td>
                <button
                  class="delete-button"
                  @click="handleDeleteCourse(course._id)"
                >
                  Delete
                </button>
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  </section>
</template>
