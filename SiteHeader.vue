<script setup>
import { onMounted, onUnmounted, ref } from 'vue'
import { categories } from '../data/categories.js'
import SiteBrand from './SiteBrand.vue'
import ShopIcon from './ShopIcon.vue'
import { cartCount } from '../data/cart.js'

defineProps({ catalogActive: Boolean, companyActive: Boolean })
const emit = defineEmits(['open-search', 'open-contact', 'open-cart'])
const header = ref(null)
const menuButton = ref(null)
const catalogButton = ref(null)
const menuOpen = ref(false)
const catalogOpen = ref(false)
const desktop = window.matchMedia('(min-width: 1001px)')

function closeMenus() {
  menuOpen.value = false
  catalogOpen.value = false
}

function closeOutside(event) {
  if (!header.value.contains(event.target)) closeMenus()
}

function onEscape(event) {
  if (event.key !== 'Escape') return
  if (catalogOpen.value) {
    catalogOpen.value = false
    catalogButton.value.focus()
  } else if (menuOpen.value) {
    closeMenus()
    menuButton.value.focus()
  }
}

function openDialog(eventName) {
  closeMenus()
  emit(eventName)
}

onMounted(() => {
  document.addEventListener('keydown', onEscape)
  document.addEventListener('pointerdown', closeOutside)
  document.addEventListener('focusin', closeOutside)
  desktop.addEventListener('change', closeMenus)
  window.addEventListener('hashchange', closeMenus)
})

onUnmounted(() => {
  document.removeEventListener('keydown', onEscape)
  document.removeEventListener('pointerdown', closeOutside)
  document.removeEventListener('focusin', closeOutside)
  desktop.removeEventListener('change', closeMenus)
  window.removeEventListener('hashchange', closeMenus)
})
</script>

<template>
  <header ref="header" class="header" @click="$event.target.closest('a') && closeMenus()">
    <div class="shell header-layout">
      <SiteBrand />
      <nav class="nav" id="site-nav" :class="{ 'is-open': menuOpen }" aria-label="Основная навигация">
        <a href="#top" :aria-current="!catalogActive && !companyActive ? 'page' : null">Главная</a>
        <button
          ref="catalogButton" type="button" class="nav-button catalog-trigger"
          :class="{ selected: catalogActive || catalogOpen }"
          :aria-expanded="catalogOpen" aria-controls="catalog-menu"
          @click="catalogOpen = !catalogOpen"
        >
          Каталог <span class="chevron" aria-hidden="true"></span>
        </button>
        <div v-show="catalogOpen" id="catalog-menu" class="mega">
          <div class="mega-inner">
            <div class="mega-head">
              <strong>Каталог оборудования</strong>
              <a href="#catalog" class="view-all">Посмотреть все <span aria-hidden="true">→</span></a>
            </div>
            <div class="mega-grid">
              <a
                v-for="category in categories" :key="category.slug" :href="category.href"
                :aria-label="category.title" :title="category.title"
              >
                <img :src="category.image" width="38" height="38" alt="">
                <span>{{ category.shortTitle }}</span>
              </a>
            </div>
          </div>
        </div>
        <a href="#project">Индивидуальный проект</a>
        <a href="#company" :aria-current="companyActive ? 'page' : null">О компании</a>
        <button class="nav-button mobile-nav-contact" type="button" @click="openDialog('open-contact')">Контакты</button>
      </nav>
      <div class="header-actions">
        <button class="icon-button" type="button" @click="openDialog('open-search')" aria-label="Поиск по каталогу" title="Поиск по каталогу">
          <span class="icon" aria-hidden="true">search</span>
        </button>
        <button class="header-cart" type="button" @click="openDialog('open-cart')" :aria-label="'Корзина, товаров ' + cartCount" title="Корзина">
          <ShopIcon name="cart" :size="23" />
          <span v-if="cartCount" aria-live="polite">{{ cartCount > 99 ? '99+' : cartCount }}</span>
        </button>
        <button class="button button-primary header-contact" type="button" @click="openDialog('open-contact')">Контакты</button>
        <button
          class="icon-button menu-toggle" type="button" ref="menuButton" aria-controls="site-nav"
          :aria-label="menuOpen ? 'Закрыть меню' : 'Открыть меню'" :aria-expanded="menuOpen"
          @click="menuOpen ? closeMenus() : menuOpen = true"
        >
          <span class="icon" aria-hidden="true">{{ menuOpen ? 'close' : 'menu' }}</span>
        </button>
      </div>
    </div>
  </header>
</template>

<style scoped>
.header-cart {
  position: relative; display: grid; place-items: center; width: 43px; height: 43px;
  color: #174591; background: var(--pale-blue); border-radius: 7px; border: 0;
}
.header-cart:hover { background: #e2edff; }
.header-cart span {
  position: absolute; right: -5px; top: -6px; min-width: 21px; padding: 0 4px; border-radius: 20px;
  font-size: .68rem; font-weight: 700; line-height: 18px; background: var(--blue); color: white; border: 2px solid white;
}
.nav-button {
  display: flex;
  align-items: center;
  gap: 9px;
  min-height: 36px;
  padding: 0 8px;
  font-size: .89rem;
  font-weight: 600;
  border: none;
  border-radius: 6px;
  background: transparent;
}
.nav-button:hover, .nav-button.selected { color: var(--blue); background: var(--pale-blue); }
.chevron { width: 7px; height: 7px; border: solid currentColor; border-width: 0 2px 2px 0; transform: translateY(-2px) rotate(45deg); }
[aria-expanded="true"] .chevron { transform: translateY(2px) rotate(225deg); }
.mega {
  position: absolute;
  top: 100%;
  inset-inline: 0;
  max-height: calc(100dvh - 82px);
  overflow-y: auto;
  overscroll-behavior: contain;
  background: white;
  border-top: 1px solid var(--border);
  box-shadow: 0 22px 30px #10204a20;
}
.mega-inner { width: min(1540px, 96%); margin: auto; padding: 22px 0 24px; }
.mega-head { display: flex; justify-content: space-between; align-items: center; padding: 0 12px 16px; }
.mega-head strong { font-size: 1.22rem; letter-spacing: -.025em; }
.mega-grid { display: grid; grid-template-columns: repeat(12, minmax(min-content, 1fr)); gap: 5px 2px; }
.mega-grid a {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 9px;
  padding: 13px 3px 8px;
  text-align: center;
  font-size: clamp(.74rem, .86vw, .85rem);
  font-weight: 600;
  line-height: 1.25;
  white-space: normal;
  text-wrap: balance;
  transition: background .16s ease;
}
.mega-grid a:hover, .mega-grid a:focus-visible { background: var(--pale-blue); color: var(--blue-dark); }
.mega-grid img { width: 38px; height: 38px; object-fit: contain; }
.mega-head .view-all { display: inline-flex; gap: 8px; padding: 0; color: var(--blue-dark); }
@media (min-width: 1241px) {
  .mega-grid { column-gap: 10px; }
}
@media (max-width: 1240px) {
  .mega-grid { grid-template-columns: repeat(8, minmax(min-content, 1fr)); }
}
@media (max-width: 1000px) {
  .nav.is-open { max-height: calc(100dvh - 70px); overflow-y: auto; overscroll-behavior: contain; }
  .nav-button { min-height: 43px; padding: 8px 12px; }
  .catalog-trigger { justify-content: space-between; }
  .mega { position: static; max-height: none; box-shadow: none; overflow: visible; border-bottom: 1px solid var(--border); }
  .mega-inner { width: 100%; padding: 7px 0 13px; }
  .mega-head { padding: 0 8px 5px; }
  .mega-head strong { display: none; }
  .mega-grid { grid-template-columns: repeat(4, minmax(min-content, 1fr)); }
  .mega-grid a { font-size: .8rem; }
}
@media (max-width: 720px) {
  .header-cart { width: 40px; height: 40px; }
}
@media (max-width: 369px) {
  .header-cart { width: 36px; }
  .header .brand :deep(small) { display: none; }
  .header .brand :deep(strong) { font-size: .99rem; }
  .header .brand :deep(img) { width: 30px; }
  .header-actions { gap: 4px; }
}
@media (max-width: 305px) {
  .header-layout { width: calc(100% - 18px); gap: 3px; }
}
@media (max-width: 540px) {
  .mega-grid { grid-template-columns: repeat(3, minmax(min-content, 1fr)); }
  .mega-grid a { font-size: .72rem; }
  .mega-grid img { width: 31px; height: 31px; }
}
@media (max-width: 399px) {
  .mega-grid { grid-template-columns: repeat(2, minmax(0, 1fr)); }
  .mega-grid a { overflow-wrap: anywhere; }
}
</style>
