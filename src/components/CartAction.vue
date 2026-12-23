<script setup>
import { computed } from 'vue'
import { quantities, setQuantity, maxQuantity } from '../data/cart.js'
import ShopIcon from './ShopIcon.vue'
const props = defineProps({ item: { type: Object, required: true } })
const quantity = computed(() => quantities.value[props.item.id] || 0)
</script>

<template>
  <div v-if="quantity" class="stepper" role="group" :aria-label="'Количество — ' + item.name">
    <button type="button" aria-label="Уменьшить количество" @click="setQuantity(item.id, quantity - 1)">
      <ShopIcon name="minus" :size="17" />
    </button>
    <output aria-live="polite">{{ quantity }} шт.</output>
    <button type="button" aria-label="Увеличить количество" :disabled="quantity >= maxQuantity" @click="setQuantity(item.id, quantity + 1)">
      <ShopIcon name="plus" :size="17" />
    </button>
  </div>
  <button v-else type="button" class="button button-primary add-cart" :aria-label="'В корзину — ' + item.name"
          @click="setQuantity(item.id, 1)">
    <ShopIcon name="cart" :size="19" /> В корзину
  </button>
</template>
<style scoped>
.stepper, .add-cart { display: inline-flex; align-items: center; justify-content: center; min-height: 44px; min-width: 149px; }
.add-cart { gap: 9px; padding: 9px 13px; font-size: .82rem; }
.stepper { background: var(--pale-blue); color: var(--blue-dark); border-radius: 9px; font-weight: 700; font-size: .84rem; }
.stepper output { flex: 1; text-align: center; white-space: nowrap; }
.stepper button { width: 42px; align-self: stretch; display: grid; place-items: center; border: 0; background: transparent; border-radius: 9px; }
.stepper button:hover { background: #dce8ff; }
.stepper button:disabled { opacity: .4; }
</style>
