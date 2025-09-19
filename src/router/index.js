import { createRouter, createWebHashHistory} from 'vue-router'
import home from '../components/home.vue'
import blog from '../components/blog'
import about from '../components/about'
import contact from '../components/contact'
import gallery from '../components/gallery'


   const routes= [
    {
      path: '/',
      name: 'home',
      component: home
    },
    {
      path: '/blog',
      name: 'blog',
      component: blog
    },
    {
      path: '/about',
      name: 'about',
      component: about
    },
    {
      path: '/contact',
      name: 'contact',
      component: contact
    },
    {
      path: '/gallery',
      name: 'gallery',
      component: gallery
    }
  ]
  const router =createRouter({
    history:createWebHashHistory(),
    routes,
  })
  export default router





