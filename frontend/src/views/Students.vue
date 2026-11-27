
<script setup>
import { ref, onMounted } from 'vue'
import { useManagementStore } from '../stores/managementStore'

const store = useManagementStore()

const form = ref({
  name: '',
  studentId: '',
  phone: '',
  zip: ''
})

const searchQuery = ref('')
const message = ref('')
const messageType = ref('success')

onMounted(() => {
  store.fetchStudents()
})

async function handleAddStudent() {
  message.value = ''

  try {
    await store.addStudent({
      name: form.value.name.trim(),
      studentId: form.value.studentId.trim(),
      phone: form.value.phone.trim(),
      zip: form.value.zip.trim()
    })

    message.value = 'Student added successfully!'
    messageType.value = 'success'

    form.value = {
      name: '',
      studentId: '',
      phone: '',
      zip: ''
    }
  } catch (error) {
    message.value = error.message
    messageType.value = 'error'
  }
}

async function handleSearch() {
  await store.fetchStudents(searchQuery.value.trim())
}

async function clearSearch() {
  searchQuery.value = ''
  await store.fetchStudents()
}

async function handleDeleteStudent(id) {
  if (!confirm('Are you sure you want to delete this student?')) {
    return
  }

  try {
    await store.deleteStudent(id)
    message.value = 'Student deleted successfully!'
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
      <h2>Student Management</h2>
      <p>Add, search, view, and manage student records.</p>
    </div>

    <div class="panel">
      <h3>Add New Student</h3>

      <form @submit.prevent="handleAddStudent">
        <div class="form-grid">
          <div class="form-group">
            <label for="studentName">Student Name</label>
            <input
              id="studentName"
              v-model="form.name"
              type="text"
              placeholder="Enter full name"
              required
            />
          </div>

          <div class="form-group">
            <label for="studentId">Student ID</label>
            <input
              id="studentId"
              v-model="form.studentId"
              type="text"
              placeholder="Enter student ID"
              required
            />
          </div>

          <div class="form-group">
            <label for="phone">Phone Number</label>
            <input
              id="phone"
              v-model="form.phone"
              type="tel"
              placeholder="Enter phone number"
              required
            />
          </div>

          <div class="form-group">
            <label for="zip">ZIP Code</label>
            <input
              id="zip"
              v-model="form.zip"
              type="text"
              placeholder="Enter ZIP code"
              required
            />
          </div>
        </div>

        <button type="submit" :disabled="store.loading">
          Add Student
        </button>
      </form>
    </div>

    <div class="panel">
      <h3>Search Students</h3>

      <form class="search-form" @submit.prevent="handleSearch">
        <input
          v-model="searchQuery"
          type="text"
          placeholder="Search by student name"
        />

        <button type="submit">Search</button>

        <button
          type="button"
          class="secondary-button"
          @click="clearSearch"
        >
          Clear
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
        <h3>Student Records</h3>
        <span>{{ store.students.length }} students</span>
      </div>

      <p v-if="store.loading">Loading students...</p>

      <p v-else-if="store.students.length === 0">
        No students found.
      </p>

      <div v-else class="table-container">
        <table>
          <thead>
            <tr>
              <th>Name</th>
              <th>Student ID</th>
              <th>Phone</th>
              <th>ZIP Code</th>
              <th>Action</th>
            </tr>
          </thead>

          <tbody>
            <tr v-for="student in store.students" :key="student._id">
              <td>{{ student.name }}</td>
              <td>{{ student.studentId }}</td>
              <td>{{ student.phone }}</td>
              <td>{{ student.zip }}</td>
              <td>
                <button
                  class="delete-button"
                  @click="handleDeleteStudent(student._id)"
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
