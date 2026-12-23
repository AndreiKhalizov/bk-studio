<script setup>
import { computed, ref, watch } from 'vue'
import { popular } from '../data/categories.js'
import { sections, searchItems, countLabel } from '../data/equipment.js'
import AppDialog from './AppDialog.vue'
import ShopIcon from './ShopIcon.vue'

const dialog = ref(null)
const input = ref('')
const list = ref(null)
const query = computed(() => input.value.trim())
const matches = computed(() => query.value ? searchItems(query.value) : [])
const shown = ref(10)
const directions = computed(() => query.value ? searchItems(query.value, sections) : popular)
const status = computed(() => {
  if (!query.value) return 'Популярные направления'
  if (!matches.value.length && !directions.value.length) return 'Ничего не найдено. Попробуйте другое название.'
  return countLabel(matches.value.length, 'товар', 'товара', 'товаров') + ' · ' +
    countLabel(directions.value.length, 'направление', 'направления', 'направлений')
})
watch(input, () => {
  shown.value = 10
  if (list.value) list.value.scrollTop = 0
})
function chooseFirst() {
  if (query.value) list.value.querySelector('a')?.click()
}
defineExpose({ open: () => { input.value = ''; dialog.value.open() } })
</script>

<template>
  <AppDialog ref="dialog" id="search-dialog" title-id="search-title" title="Поиск по каталогу" close-label="Закрыть поиск">
    <label class="search-field">
      <span class="icon" aria-hidden="true">search</span>
      <input id="catalog-search" v-model="input" type="search" aria-label="Товар или направление" placeholder="Например, сварщик или БПЛА" autofocus @keydown.enter.prevent="chooseFirst">
    </label>
    <p class="search-status" aria-live="polite">{{ status }}</p>
    <div class="matches" ref="list">
      <h3 v-if="matches.length">Товары</h3>
      <a v-for="item in matches.slice(0, shown)" :key="item.id" class="match" :href="item.href" @click="dialog.close()">
        <img :src="item.photo" alt="" width="58" height="48" loading="lazy">
        <span><strong>{{ item.name }}</strong><small>{{ item.type }} · {{ item.section.title }}</small></span>
        <ShopIcon name="right" :size="17" />
      </a>
      <button type="button" class="show-more" v-if="matches.length > shown" @click="shown += 10">Показать ещё товары</button>
      <h3 v-if="directions.length && query">Направления</h3>
      <a v-for="category in directions" :key="category.slug" class="match direction" :href="category.href" @click="dialog.close()">
        <img :src="category.image" alt="" width="34" height="34">
        <strong>{{ category.title }}</strong>
        <ShopIcon name="right" :size="17" />
      </a>
    </div>
    <a class="view-all" href="#catalog" @click="dialog.close()">Весь каталог оборудования →</a>
  </AppDialog>
</template>

<style scoped>
#search-dialog { width: min(650px, calc(100% - 24px)); }
.search-field input { font-size: .94rem; }
.matches { max-height: min(47dvh, 406px); overflow-y: auto; margin: 10px -5px 16px; padding-inline: 5px; overscroll-behavior: contain; }
.match { display: grid; grid-template-columns: 58px minmax(0,1fr) 20px; align-items: center; gap: 12px; padding: 10px; font-size: .9rem; line-height: 1.32; overflow-wrap: anywhere; border-top: 1px solid #e8edf7; }
.match img { object-fit: contain; justify-self: center; }
.match small { display: block; color: var(--muted); font-size: .77rem; margin-top: 5px; }
.match:hover, .match:focus-visible { background: #edf4ff; color: var(--blue-dark); outline-offset: -3px; }
.direction { grid-template-columns: 36px minmax(0,1fr) 20px; }
.show-more { padding: 10px 0; font-weight: 600; color: var(--blue-dark); background: transparent; border: 0; }
.matches h3 { margin: 14px 0 9px; font-size: .96rem; }
.matches h3:first-child { margin-top: 0; }
@media (max-width: 530px) {
  #search-dialog { padding: 14px; }
  .match { gap: 7px; font-size: .81rem; overflow-wrap: anywhere; padding-inline: 2px; }
  .search-field input { font-size: .8rem; }
  .search-field { padding-inline: 7px; gap: 5px; }
  .view-all { font-size: .8rem; }
}
</style>
