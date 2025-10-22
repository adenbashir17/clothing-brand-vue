// A simple reactive cart store without external state library.
// Exports functions & reactive data. Uses localStorage for persistence.

import { reactive, computed, watch } from 'vue'

const STORAGE_KEY = 'clothing_brand_cart_v1'

const state = reactive({
  items: JSON.parse(localStorage.getItem(STORAGE_KEY) || '[]')
})

// item structure: { id, title, price, image, quantity }

function saveToStorage() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(state.items))
}

// watch side effects to persist
watch(
  () => state.items,
  () => {
    saveToStorage()
  },
  { deep: true }
)

export function addToCart(product, quantity = 1) {
  const existing = state.items.find(i => i.id === product.id)
  if (existing) {
    existing.quantity += quantity
  } else {
    state.items.push({
      id: product.id,
      title: product.title,
      price: product.price,
      image: product.image,
      quantity
    })
  }
}

export function removeFromCart(productId) {
  const idx = state.items.findIndex(i => i.id === productId)
  if (idx !== -1) state.items.splice(idx, 1)
}

export function updateQuantity(productId, quantity) {
  const item = state.items.find(i => i.id === productId)
  if (!item) return
  item.quantity = Number(quantity)
  if (item.quantity <= 0) {
    removeFromCart(productId)
  }
}

export function clearCart() {
  state.items.splice(0, state.items.length)
}

export const cartCount = computed(() =>
  state.items.reduce((sum, it) => sum + Number(it.quantity), 0)
)

export const cartTotal = computed(() =>
  state.items.reduce((sum, it) => sum + it.price * it.quantity, 0)
)

export function useCart() {
  return {
    state,
    addToCart,
    removeFromCart,
    updateQuantity,
    clearCart,
    cartCount,
    cartTotal
  }
}
