<template>
  <div class="card">
    <img :src="product.image" :alt="product.title" />
    <h3>{{ product.title }}</h3>
    <div class="space-between">
      <div class="price">$ {{ product.price.toFixed(2) }}</div>
      <div class="text-muted" style="font-size:13px">{{ product.category }}</div>
    </div>
    <div style="display:flex; gap:8px; margin-top:8px;">
      <router-link :to="`/product/${product.id}`" class="btn secondary small">View Details</router-link>
      <button @click="addNow" class="btn small">Add to Cart</button>
    </div>
  </div>
</template>

<script>
import { useCart } from '../store/cart'
export default {
  props: { product: { type: Object, required: true } },
  setup(props) {
    const { addToCart } = useCart()
    function addNow() {
      addToCart(props.product, 1)
      // small local notification
      const el = document.createElement('div')
      el.textContent = 'Added to cart'
      el.style.position = 'fixed'
      el.style.right = '20px'
      el.style.bottom = '20px'
      el.style.background = '#0f172a'
      el.style.color = 'white'
      el.style.padding = '8px 12px'
      el.style.borderRadius = '8px'
      document.body.appendChild(el)
      setTimeout(() => el.remove(), 900)
    }
    return { addNow }
  }
}
</script>
