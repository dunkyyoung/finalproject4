<template>
  <div class="p-4 space-y-4">
    <input v-model="store.searchQuery" @keyup.enter="store.fetchRecipes"
           class="w-full px-4 py-2 border rounded-lg focus:outline-none"
           placeholder="Поиск рецепта..." />
    <div v-if="store.recipes.length === 0" class="text-center text-gray-500">Нет результатов</div>
    <div v-for="recipe in store.recipes" :key="recipe.id"
         class="bg-white rounded-lg shadow p-4 flex justify-between items-center">
      <div>
        <h3 class="text-lg font-semibold">{{ recipe.name }}</h3>
        <p class="text-sm text-gray-500">{{ recipe.difficulty }}</p>
      </div>
      <button @click="addToFavorites(recipe)"
              class="bg-blue-500 text-white px-3 py-1 rounded-lg hover:bg-blue-600">
        +
      </button>
    </div>
  </div>
</template>

<script setup>
import { useRecipesStore } from '../stores/recipes'
import { useFavoritesStore } from '../stores/favorites'

const store = useRecipesStore()
const favorites = useFavoritesStore()

function addToFavorites(recipe) {
  favorites.add(recipe)
}
</script>