<template>
  <div class="navbar">
    <div class="brand">
      <div class="logo">CB</div>
      <div>
        <h1>Clothing Brand</h1>
        <div class="text-muted" style="font-size:12px">Modern apparel & essentials</div>
      </div>
    </div>

    <div style="flex:1; margin-left:18px;">
      <div class="input" role="search">
        <svg height="18" width="18" viewBox="0 0 24 24" fill="none"><path d="M21 21l-4.35-4.35" stroke="#8b90a0" stroke-width="2" stroke-linecap="round"/></svg>
        <input v-model="q" @input="onSearch" placeholder="Search products..." />
      </div>
    </div>

    <div class="nav-actions">
      <router-link to="/" class="btn secondary small">Home</router-link>
      <router-link to="/cart" class="btn small">
        Cart ({{ cartCount }})
      </router-link>
    </div>
  </div>
</template>

<script>
import { ref, watch } from 'vue'
import { useCart } from '../store/cart'

export default {
  setup() {
    const q = ref('')
    const { cartCount } = useCart()

    // Emit a search event on window so Home can pick it (simple cross-component)
    watch(q, (v) => {
      window.dispatchEvent(new CustomEvent('global:search', { detail: v }))
    })

    return { q, cartCount }
  },
}
</script>
