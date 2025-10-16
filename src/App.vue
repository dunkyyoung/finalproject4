<template>
  <div>
    <nav class="bg-white shadow p-4 flex gap-4">
      <router-link to="/" class="text-blue-600 hover:underline">Все рецепты</router-link>
      <router-link to="/favorites" class="text-blue-600 hover:underline">Избранное</router-link>
    </nav>
    <router-view />
  </div>
</template>