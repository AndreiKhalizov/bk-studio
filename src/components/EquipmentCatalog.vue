<script setup>
import { computed, nextTick, ref, watch } from 'vue'
import { sections, products, searchItems, countLabel } from '../data/equipment.js'
import CartAction from './CartAction.vue'
import ShopIcon from './ShopIcon.vue'
import CategoryArt from './CategoryArt.vue'

const props = defineProps({ category: Object, targetId: String })
const items = props.category ? sections.find(s => s.slug === props.category.slug).items : products
const query = ref('')
const selectedTypes = ref([])
const inStock = ref(false)
const indexed = ref(false)
const sort = ref('default')
const pageSize = 12
const targetIndex = items.findIndex(item => item.id === props.targetId)
const page = ref(1 + Math.floor(Math.max(0, targetIndex) / pageSize))
function hasDetails(item) {
  return item.hasPage && (!props.category || props.category.slug === item.slug)
}
const results = ref(null)
const mobileFilters = ref(false)
const types = [...new Set(items.map(item => item.type))].sort((a,b) => a.localeCompare(b, 'ru'))
const hasIndex = items.some(item => item.index)
const stockCount = items.filter(item => item.stock).length
const matchCount = computed(() => selectedTypes.value.length + Number(inStock.value) + Number(indexed.value))
const filtered = computed(() => {
  const list = searchItems(query.value, items).filter(item =>
    (!inStock.value || item.stock) && (!indexed.value || item.index) &&
    (!selectedTypes.value.length || selectedTypes.value.includes(item.type)))
  if (sort.value === 'name') list.sort((a, b) => a.name.localeCompare(b.name, 'ru'))
  if (sort.value === 'stock') list.sort((a, b) => Number(b.stock) - Number(a.stock))
  return list
})
const pageCount = computed(() => Math.ceil(filtered.value.length / pageSize))
const pageNumbers = computed(() => {
  const first = Math.max(1, Math.min(page.value - 2, pageCount.value - 4))
  return Array.from({ length: Math.min(pageCount.value, 5) }, (_, i) => first + i)
})
const pageItems = computed(() => filtered.value.slice((page.value - 1) * pageSize, page.value * pageSize))

watch([query, selectedTypes, inStock, indexed, sort], () => { page.value = 1 })

function resetFilters() {
  selectedTypes.value = []
  query.value = ''
  inStock.value = false
  indexed.value = false
}

async function changePage(number) {
  page.value = number
  await nextTick()
  results.value.scrollIntoView({ behavior: 'instant' })
  results.value.focus({ preventScroll: true })
}

function toggleStock() {
  const showStock = !inStock.value
  resetFilters()
  inStock.value = showStock
  changePage(1)
}

</script>
<template>
  <div :id="category?.href.slice(1) || 'catalog'" class="shell equipment">
    <nav class="crumbs" aria-label="Хлебные крошки">
      <a href="#top">Главная</a>
      <span aria-hidden="true">/</span>
      <a v-if="category" href="#catalog">Каталог оборудования</a>
      <span v-else aria-current="page">Каталог оборудования</span>
      <template v-if="category"><span aria-hidden="true">/</span><span aria-current="page">{{ category.title }}</span></template>
    </nav>

    <div class="page-heading">
      <h1>{{ category?.title || 'Каталог оборудования' }}</h1>
      <a v-if="category" class="view-all" href="#catalog">Все направления <span aria-hidden="true">→</span></a>
      <button v-else type="button" class="button button-primary" :aria-pressed="inStock" @click="toggleStock">
        {{ inStock ? 'Показать все товары' : 'В наличии' }}
      </button>
    </div>

    <nav v-if="!category" class="directory" aria-label="Направления обучения">
      <a v-for="section in sections" :key="section.slug" :href="section.href" :aria-label="section.title">
        <CategoryArt :section="section" />
        <span class="direction-caption">
          <strong>{{ section.cardTitle }}</strong>
          <span class="go"><ShopIcon name="diagonal" :size="18" /></span>
        </span>
      </a>
    </nav>

    <section ref="results" class="results" tabindex="-1" aria-labelledby="results-heading">
      <div class="results-title">
        <h2 id="results-heading">{{ category ? 'Оборудование' : inStock ? 'В наличии' : 'Все товары' }}</h2>
        <span aria-live="polite">{{ countLabel(filtered.length,'товар','товара','товаров') }}</span>
      </div>
      <div class="tools">
        <label class="search-field">
          <span class="icon" aria-hidden="true">search</span>
          <input v-model="query" type="search" aria-label="Поиск по товарам" placeholder="Название или тип оборудования">
        </label>
        <select v-model="sort" aria-label="Сортировка товаров">
          <option value="default">По умолчанию</option>
          <option value="name">По названию</option>
          <option value="stock">Сначала в наличии</option>
        </select>
        <button type="button" class="filter-toggle" :aria-expanded="mobileFilters" aria-controls="filters" @click="mobileFilters = !mobileFilters">
          Фильтры{{ matchCount ? ' (' + matchCount + ')' : '' }} {{ mobileFilters ? '−' : '+' }}
        </button>
      </div>

      <div class="catalog-body">
        <aside id="filters" :class="{ expanded: mobileFilters }" aria-label="Фильтры каталога">
          <div class="filter-head">
            <strong>Фильтры</strong>
            <button type="button" :disabled="!matchCount && !query" @click="resetFilters">Сбросить</button>
          </div>
          <label class="choice" :class="{unavailable: !stockCount}">
            <input v-model="inStock" type="checkbox" :disabled="!stockCount">
            В наличии <small>{{ stockCount }}</small>
          </label>
          <label v-if="hasIndex" class="choice"><input v-model="indexed" type="checkbox">Индекс НВНП</label>
          <details open>
            <summary>Тип оборудования</summary>
            <div class="type-list">
              <label v-for="type in types" :key="type" class="choice">
                <input v-model="selectedTypes" type="checkbox" :value="type">
                <span>{{ type }}</span><small>{{ items.filter(item => item.type === type).length }}</small>
              </label>
            </div>
          </details>
          <button type="button" class="button button-primary apply" @click="mobileFilters = false; changePage(1)">
            Показать товары ({{ filtered.length }})
          </button>
        </aside>

        <div class="products">
          <div v-if="!pageItems.length" class="empty">
            <strong>Товары не найдены</strong>
            <button type="button" class="button button-primary" @click="resetFilters">Сбросить фильтры</button>
          </div>
          <div v-else class="product-grid" :class="{ pair: items.length <= 2 }">
            <article v-for="item in pageItems" :key="item.id" class="product"
                     :id="'item-' + item.id" :class="{ targeted: item.id === targetId }" tabindex="-1">
              <component :is="hasDetails(item) ? 'a' : 'div'" class="product-link" :href="hasDetails(item) ? item.href : null">
                <span class="equipment-photo">
                  <img :src="item.photo" loading="lazy" decoding="async" alt="">
                </span>
                <span class="product-info">
                  <span class="product-type">{{ item.type }}</span>
                  <strong>{{ item.name }}</strong>
                  <span v-if="item.stock" class="available">В наличии</span>
                </span>
              </component>
              <div class="product-end">
                <a v-if="hasDetails(item)" class="more" :href="item.href" :aria-label="'Подробнее — ' + item.name">Подробнее <ShopIcon name="arrow" :size="16" /></a>
                <CartAction :item="item" />
              </div>
            </article>
          </div>
          <nav v-if="pageCount > 1" class="pagination" aria-label="Страницы каталога">
            <button type="button" aria-label="Предыдущая страница" :disabled="page === 1" @click="changePage(page - 1)">←</button>
            <button v-for="number in pageNumbers" :key="number" type="button" :aria-current="page === number ? 'page' : null" @click="changePage(number)">{{ number }}</button>
            <button type="button" aria-label="Следующая страница" :disabled="page === pageCount" @click="changePage(page + 1)">→</button>
          </nav>
        </div>
      </div>
    </section>
  </div>
</template>

<style scoped src="./equipment.css"></style>
