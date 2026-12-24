<script setup>
import { computed, nextTick, onMounted, onUnmounted, ref } from 'vue'
import classroom from './assets/classroom.webp'
import CatalogSearch from './components/CatalogSearch.vue'
import CatalogSection from './components/CatalogSection.vue'
import EquipmentCatalog from './components/EquipmentCatalog.vue'
import ProductPage from './components/ProductPage.vue'
import CartDialog from './components/CartDialog.vue'
import { byId } from './data/equipment.js'
import { categories } from './data/categories.js'
import CompanyAdvantages from './components/CompanyAdvantages.vue'
import CompanyPage from './components/CompanyPage.vue'
import ContactDialog from './components/ContactDialog.vue'
import HeroCarousel from './components/HeroCarousel.vue'
import SiteFooter from './components/SiteFooter.vue'
import SiteHeader from './components/SiteHeader.vue'

const searchDialog = ref(null)
const contactDialog = ref(null)
const cartDialog = ref(null)
const main = ref(null)
const route = ref(window.location.hash)
const inCompany = computed(() => route.value === '#company')
const inCatalog = computed(() => route.value === '#catalog' || route.value.startsWith('#catalog/'))
const category = computed(() => categories.find(item => route.value.split('/item/')[0] === item.href))
const targetId = computed(() => route.value.split('/item/')[1])
const product = computed(() => {
  const match = route.value.match(/^#product\/(\d+)$/)
  const item = match && byId.get(match[1])
  return item?.hasPage ? item : null
})
const homeTitle = document.title
let lastList

function skipToMain() {
  main.value.focus({ preventScroll: true })
  main.value.scrollIntoView()
}

async function updatePage() {
  if (inCatalog.value) lastList = { hash: route.value, top: window.scrollY }
  const returning = product.value && lastList?.hash === window.location.hash
  route.value = window.location.hash
  const title = product.value?.name || category.value?.title || (inCatalog.value && 'Каталог оборудования') || (inCompany.value && 'О компании')
  document.title = title ? title + ' — БК-студия' : homeTitle
  await nextTick()
  const listing = inCatalog.value && targetId.value && document.getElementById('item-' + targetId.value)
  if (listing) {
    listing.scrollIntoView({ behavior: 'instant', block: 'center' })
    listing.focus({ preventScroll: true })
  } else if (inCompany.value || inCatalog.value || product.value || !route.value || route.value === '#top') {
    window.scrollTo({ top: returning ? lastList.top : 0, behavior: 'instant' })
  } else {
    document.getElementById(route.value.slice(1))?.scrollIntoView()
  }
}

onMounted(() => {
  window.addEventListener('hashchange', updatePage)
  updatePage()
})
onUnmounted(() => window.removeEventListener('hashchange', updatePage))
</script>

<template>
  <a class="skip-link" href="#main" @click.prevent="skipToMain">К содержанию</a>
  <SiteHeader :catalog-active="inCatalog || !!product" :company-active="inCompany" @open-search="searchDialog.open()" @open-contact="contactDialog.open()" @open-cart="cartDialog.open()" />
  <main v-if="inCompany || product || inCatalog" ref="main" tabindex="-1" id="main">
    <CompanyPage v-if="inCompany" />
    <ProductPage v-if="product" :key="product.id" :item="product" @consult="contactDialog.open(product.title)" @open-cart="cartDialog.open()" />
    <KeepAlive :max="1">
      <EquipmentCatalog v-if="inCatalog" :key="route" :category="category" :target-id="targetId" />
    </KeepAlive>
  </main>
  <main v-else ref="main" tabindex="-1" id="main">
    <div class="shell intro">
      <HeroCarousel />
    </div>

    <CompanyAdvantages />
    <CatalogSection />

    <section class="shell section" id="project" aria-labelledby="project-title">
      <div class="project">
        <div class="project-content">
          <p class="eyebrow project-label">Индивидуальный проект</p>
          <h2 id="project-title">Оборудование<br> под вашу задачу</h2>
          <p>Разработаем тренажёр, учебный стенд или лабораторию с учётом вашей программы обучения и помещения.</p>
          <span class="circuit-trace" aria-hidden="true"></span>
          <button type="button" class="button button-primary project-cta" @click="contactDialog.open()">
            <span>Заказать консультацию<br> по оборудованию</span>
          </button>
        </div>
        <div class="project-media">
          <img :src="classroom" alt="Учебный класс БК-студии с компьютерными тренажёрами" width="1170" height="400" loading="lazy">
        </div>
      </div>
    </section>

    <section class="shell section about" aria-labelledby="about-title">
      <div>
        <p class="eyebrow section-label">О компании</p>
        <h2 id="about-title">БК-студия</h2>
      </div>
      <div>
        <p>Разрабатываем и производим учебное оборудование в Нижнем Новгороде. Помогаем школам, колледжам, вузам и предприятиям организовать практическое обучение.</p>
        <a href="#company" class="view-all">Подробнее о компании <span aria-hidden="true">→</span></a>
      </div>
    </section>
  </main>
  <SiteFooter />
  <CatalogSearch ref="searchDialog" />
  <ContactDialog ref="contactDialog" />
  <CartDialog ref="cartDialog" />
</template>
