import { createRouter, createWebHashHistory } from 'vue-router'
import Home from '../components/home.vue'
import Blog from '../components/Blog.vue'
import Gallery from '../components/Gallery.vue'
import About from '../components/About.vue'
import Contact from '../components/Contact.vue'

const routes = [
  { path: '/', name: 'home', component: Home },
  { path: '/blog', name: 'blog', component: Blog },
  { path: '/gallery', name: 'gallery', component: Gallery },
  { path: '/about', name: 'about', component: About },
  { path: '/contact', name: 'contact', component: Contact },
]

const router = createRouter({
  history: createWebHashHistory(),
  routes,
})

export default router
