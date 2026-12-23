<script setup>
import CategoryArt from './CategoryArt.vue'
import { popular } from '../data/categories.js'
</script>

<template>
  <section class="shell catalog section" id="directions" aria-labelledby="catalog-title">
    <div class="directions-heading">
      <h2 id="catalog-title">Направления обучения</h2>
      <a class="view-all" href="#catalog">Посмотреть все <span aria-hidden="true">→</span></a>
    </div>
    <h3 class="catalog-subtitle">Популярное</h3>

    <div class="catalog-grid">
      <a v-for="category in popular" :key="category.slug" :href="category.href" class="category-card">
        <div class="category-text">
          <h4>{{ category.cardTitle }}</h4>
          <p>{{ category.description }}</p>
        </div>
        <div class="category-visual">
          <CategoryArt :section="category" compact />
        </div>
      </a>
    </div>
  </section>
</template>

<style scoped>
.directions-heading { display: flex; gap: 12px; flex-wrap: wrap; align-items: baseline; justify-content: space-between; }
.category-card:hover { border-color: var(--blue); --corner-stroke: var(--blue); }
.category-card:hover h4 { color: var(--blue-dark); }
</style>
