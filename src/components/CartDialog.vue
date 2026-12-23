<script setup>
import { ref } from 'vue'
import { cartCount, lines, saved, setQuantity } from '../data/cart.js'
import { countLabel } from '../data/equipment.js'
import AppDialog from './AppDialog.vue'
import ShopIcon from './ShopIcon.vue'
import CartAction from './CartAction.vue'

const cart = ref(null)
defineExpose({ open: () => cart.value.open() })
</script>

<template>
  <AppDialog ref="cart" id="shop-cart" title-id="cart-title" title="Корзина" close-label="Закрыть корзину">
    <div v-if="!cartCount" class="cart-empty">
      <ShopIcon name="cart" :size="48" />
      <strong>Корзина пока пуста</strong>
      <a href="#catalog" class="button button-primary" @click="cart.close()">Перейти в каталог</a>
    </div>
    <template v-else>
      <p v-if="!saved" role="status">Браузер блокирует сохранение. Корзина доступна до перезагрузки страницы.</p>
      <ul class="cart-list">
        <li v-for="{ product } in lines" :key="product.id" class="cart-row">
          <a :href="product.href" tabindex="-1" aria-hidden="true" @click="cart.close()">
            <img :src="product.photo" width="104" height="90" alt="">
          </a>
          <div class="cart-info">
            <small>{{ product.section.title }}</small>
            <a :href="product.href" @click="cart.close()">{{ product.hasPage ? product.name : product.title }}</a>
            <CartAction :item="product" />
          </div>
          <button type="button" class="remove" :aria-label="'Удалить — ' + product.name" @click="setQuantity(product.id, 0)">
            <ShopIcon name="trash" :size="19" />
          </button>
        </li>
      </ul>
      <div class="summary">
        <strong aria-live="polite">{{ countLabel(lines.length, 'позиция', 'позиции', 'позиций') }} <span>{{ cartCount }} шт.</span></strong>
        <button type="button" class="button button-primary order" aria-disabled="true">Заказать</button>
        <button type="button" class="back" @click="cart.close()">Продолжить выбор</button>
      </div>
    </template>
  </AppDialog>
</template>

<style scoped>
#shop-cart {
  margin: 0 0 0 auto; width: min(515px, 100%); max-width: 100%; height: 100dvh; max-height: 100dvh;
  border-radius: 20px 0 0 20px; border: 0; padding: 26px; overflow: auto; overscroll-behavior: contain;
}
#shop-cart[open] { display: flex; flex-direction: column; }
#shop-cart :deep(.dialog-top) { flex-shrink: 0; }
#shop-cart p { font-size: .92rem; }
.cart-empty { margin: auto; display: grid; justify-items: center; gap: 20px; padding: 15px 0; color: var(--blue); }
.cart-empty strong { font-family: var(--font-display); color: var(--navy); }
.cart-list { padding: 0; list-style: none; overflow-y: auto; min-height: 150px; flex: 1 1 auto; }
.cart-row { display: grid; grid-template-columns: 100px minmax(0,1fr) 32px; align-items: start; gap: 15px; border-top: 1px solid var(--border); padding-block: 20px; }
.cart-row img { object-fit: contain; }
.cart-info { display: grid; gap: 7px; justify-items: start; overflow-wrap: anywhere; min-width: 0; }
.cart-info a { font-weight: 700; font-size: .94rem; line-height: 1.4; }
.cart-info a:hover { color: var(--blue); }
.cart-info small { color: var(--muted); line-height: 1.35; }
.cart-info :deep(.stepper) { margin-top: 5px; }
.remove, .back { border: none; background: transparent; padding: 0; }
.remove { width: 32px; height: 35px; display: grid; place-items: center; color: var(--muted); border-radius: 8px; }
.remove:hover { color: #b4371d; background: #ffece7; }
.back { padding-block: 5px; color: var(--blue-dark); font-size: .89rem; font-weight: 600; }
.back:hover { text-decoration: underline; }
.summary { display: grid; flex-shrink: 0; gap: 13px; border-top: 1px solid var(--border); padding-top: 20px; }
.summary strong { display: flex; justify-content: space-between; font-family: var(--font-display); }
.summary .order { min-height: 50px; cursor: default; }
@media (max-width: 500px) {
  #shop-cart { padding: 16px; border-radius: 0; }
  .cart-row { gap: 9px; grid-template-columns: 70px minmax(0,1fr) 32px; }
}
@media (max-width: 335px) {
  .cart-row { grid-template-columns: minmax(0,1fr) 32px; }
  .cart-row > a { display: none; }
}
</style>
