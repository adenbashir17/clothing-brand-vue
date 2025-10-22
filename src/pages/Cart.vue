<template>
  <div>
    <h2>Shopping Cart</h2>
    <div v-if="items.length === 0" class="center" style="margin-top:28px">
      <p>Your cart is empty.</p>
      <router-link to="/" class="btn small">Continue shopping</router-link>
    </div>

    <div v-else style="margin-top:12px">
      <div class="cart-list">
        <CartItem v-for="it in items" :key="it.id" :item="it" />
      </div>

      <div class="totals" style="margin-top:12px">
        <div class="space-between">
          <div class="text-muted">Items: {{ items.length }}</div>
          <div style="font-weight:700">Grand total: ${{ cartTotal.toFixed(2) }}</div>
        </div>
        <div style="margin-top:12px; display:flex; gap:8px; justify-content:flex-end;">
          <button class="btn secondary" @click="clearCart">Clear Cart</button>
          <button class="btn" @click="checkout">Checkout</button>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
import { computed } from 'vue'
import { useCart } from '../store/cart'
import CartItem from '../components/CartItem.vue'

export default {
  components: { CartItem },
  setup() {
    const { state, clearCart, cartTotal } = useCart()
    const items = computed(() => state.items)

    function checkout(){
      // simple demo checkout flow
      alert(`Checkout - total: $${cartTotal.value.toFixed(2)} (demo)`)
    }

    return { items, clearCart, checkout, cartTotal }
  }
}
</script>
