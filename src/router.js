import { createRouter, createWebHistory } from 'vue-router'
import AllRecipes from './pages/AllRecipes.vue'
import Favorites from './pages/Favorites.vue'

export default createRouter({
  history: createWebHistory(),
  routes: [
    { path: '/', component: AllRecipes },
    { path: '/favorites', component: Favorites }
  ]
})