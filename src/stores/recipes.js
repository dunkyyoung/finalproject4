import { defineStore } from 'pinia'
import axios from 'axios'

export const useRecipesStore = defineStore('recipes', {
  state: () => ({
    recipes: [],
    searchQuery: ''
  }),
  actions: {
    async fetchRecipes() {
      const res = await axios.get(`https://dummyjson.com/recipes/search?q=${this.searchQuery}`)
      this.recipes = res.data.recipes
    }
  }
})