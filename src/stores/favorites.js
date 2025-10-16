import { defineStore } from 'pinia'

export const useFavoritesStore = defineStore('favorites', {
  state: () => ({
    favorites: []
  }),
  actions: {
    add(recipe) {
      if (!this.favorites.find(r => r.id === recipe.id)) {
        this.favorites.push({ ...recipe, watched: false })
      }
    },
    remove(id) {
      this.favorites = this.favorites.filter(r => r.id !== id)
    },
    toggleWatched(id) {
      const recipe = this.favorites.find(r => r.id === id)
      if (recipe) recipe.watched = !recipe.watched
    }
  }
})