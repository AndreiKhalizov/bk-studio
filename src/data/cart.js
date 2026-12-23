import { computed, ref } from 'vue'
import { byId } from './equipment.js'

const storageKey = 'bk-studio.cart.v1'
export const maxQuantity = 999

function readCart(value) {
  const result = {}
  try {
    for (const [id, quantity] of Object.entries(JSON.parse(value) || {})) {
      if (byId.has(id) && Number.isInteger(quantity) && quantity > 0) {
        result[id] = Math.min(quantity, maxQuantity)
      }
    }
  } catch { /* Invalid or obsolete data can be ignored. */ }
  return result
}

export const saved = ref(true)
export const quantities = ref({})
try {
  quantities.value = readCart(localStorage.getItem(storageKey))
} catch {
  saved.value = false
}

window.addEventListener('storage', event => {
  if (!event.key || event.key === storageKey) quantities.value = readCart(event.newValue)
})

export const lines = computed(() => Object.entries(quantities.value)
  .map(([id, quantity]) => ({ product: byId.get(id), quantity })))
export const cartCount = computed(() => lines.value.reduce((sum, line) => sum + line.quantity, 0))

export function setQuantity(id, quantity) {
  if (!byId.has(id) || !Number.isInteger(quantity)) return
  if (quantity > 0) quantities.value[id] = Math.min(maxQuantity, quantity)
  else delete quantities.value[id]
  try {
    localStorage.setItem(storageKey, JSON.stringify(quantities.value))
    saved.value = true
  } catch {
    saved.value = false
  }
}
