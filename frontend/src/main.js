
import { createApp } from 'vue'
import { createPinia } from 'pinia'
import { createRouter, createWebHistory } from 'vue-router'

import './style.css'
import App from './App.vue'

import Students from './views/Students.vue'
import Courses from './views/Courses.vue'
import Enrollments from './views/Enrollments.vue'

const routes = [
  { path: '/', redirect: '/students' },
  { path: '/students', component: Students },
  { path: '/courses', component: Courses },
  { path: '/enrollments', component: Enrollments }
]

const router = createRouter({
  history: createWebHistory(),
  routes
})

const app = createApp(App)

app.use(createPinia())
app.use(router)

app.mount('#app')
