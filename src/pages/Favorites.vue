<template>
  <div class="p-4 space-y-4">
    <select v-model="filter"
            class="w-full p-2 border rounded-lg">
      <option>All</option>
      <option>Easy</option>
      <option>Medium</option>
    </select>
    <div v-for="recipe in filtered" :key="recipe.id"
         class="bg-white rounded-lg shadow p-4 space-y-2">
      <div class="flex justify-between items-center">
        <div>
          <h3 class="text-lg font-semibold">{{ recipe.name }}</h3>
          <p class="text-sm text-gray-500">{{ recipe.difficulty }}</p>
        </div>
        <div class="flex gap-2">
          <button @click="favorites.remove(recipe.id)"
                  class="text-red-500 hover:underline">Удалить</button>
          <button @click="favorites.toggleWatched(recipe.id)"
                  class="text-indigo-500 hover:underline">
            Просмотрено: {{ recipe.watched }}
          </button>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed } from 'vue'
import { useFavoritesStore } from '../stores/favorites'

const favorites = useFavoritesStore()
const filter = ref('All')

const filtered = computed(() => {
  if (filter.value === 'All') return favorites.favorites
  return favorites.favorites.filter(r => r.difficulty === filter.value)
})
</script>