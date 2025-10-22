<template>
  <div>
    <div v-if="loading" class="center"><div class="spinner"></div></div>

    <div v-else-if="product" class="detail">
      <div class="left card">
        <img :src="product.image" alt="" />
      </div>
      <div class="right">
        <div class="card">
          <h2 style="margin:0">{{ product.title }}</h2>
          <div class="text-muted" style="margin-top:6px">{{ product.category }}</div>
          <div style="margin-top:12px; font-size:18px; font-weight:700; color:var(--accent)">$ {{ product.price.toFixed(2) }}</div>
          <div style="margin-top:12px">{{ product.description }}</div>
          <div style="margin-top:12px" class="space-between">
            <div>
              <div class="text-muted">Rating: {{ product.rating?.rate ?? '—' }} / 5</div>
              <div class="text-muted">Reviews: {{ product.rating?.count ?? 0 }}</div>
            </div>
            <div>
              <input v-model.number="qty" class="qty-input" type="number" min="1" />
              <button @click="add" class="btn" style="margin-left:8px">Add to Cart</button>
            </div>
          </div>
        </div>

        <div style="margin-top:12px" class="card">
          <h4 style="margin:0">More from this category</h4>
          <div style="margin-top:12px" class="grid">
            <div v-for="p in more" :key="p.id" class="card" style="padding:8px;">
              <img :src="p.image" style="height:120px" />
              <div style="margin-top:8px">{{ p.title }}</div>
              <div style="margin-top:8px; display:flex; justify-content:space-between; align-items:center;">
                <div class="price">${{ p.price.toFixed(2) }}</div>
                <router-link :to="`/product/${p.id}`" class="btn secondary small">View</router-link>
              </div>
            </div>
          </div>
        </div>

      </div>
    </div>

    <div v-else class="center">
      <p>Product not found.</p>
    </div>
  </div>
</template>

<script>
import { ref, onMounted } from 'vue'
import { useCart } from '../store/cart'

export default {
  props: ['id'],
  setup(props) {
    const product = ref(null)
    const more = ref([])
    const loading = ref(true)
    const qty = ref(1)
    const { addToCart } = useCart()

    async function load() {
      loading.value = true
      try {
        const res = await fetch(`https://fakestoreapi.com/products/${props.id}`)
        const data = await res.json()
        product.value = data

        // fetch more from same category
        const res2 = await fetch('https://fakestoreapi.com/products')
        const all = await res2.json()
        more.value = all.filter(p => p.category === data.category && p.id !== data.id).slice(0, 4)
      } catch (err) {
        console.error(err)
      } finally {
        loading.value = false
      }
    }

    function add() {
      addToCart(product.value, qty.value || 1)
      // toast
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

    onMounted(load)

    return { product, more, loading, qty, add }
  }
}
</script>
