<template>
  <div>
    <div class="hero">
      <div>
        <h2 style="margin:0">Discover our Apparel</h2>
        <div class="text-muted" style="margin-top:6px">Handpicked clothing — modern essentials.</div>
        <div style="margin-top:10px">
          <span class="text-muted">Showing</span>
          <strong> {{ filteredProducts.length }} </strong>
          <span class="text-muted">items</span>
        </div>
      </div>
      <div style="min-width:240px">
        <div class="filters">
          <select v-model="selectedCategory" @change="onFilter">
            <option value="">All categories</option>
            <option v-for="c in categories" :key="c" :value="c">{{ c }}</option>
          </select>
          <select v-model="sortBy" class="sort" @change="onSort">
            <option value="">Sort</option>
            <option value="price-asc">Price: Low → High</option>
            <option value="price-desc">Price: High → Low</option>
          </select>
        </div>
      </div>
    </div>

    <div v-if="loading" class="center">
      <div class="spinner"></div>
    </div>

    <div v-else>
      <div v-if="filteredProducts.length === 0" class="center" style="margin-top:20px">
        <p>No products found.</p>
      </div>
      <div class="grid" style="margin-top:16px">
        <ProductCard v-for="p in paginated" :key="p.id" :product="p" />
      </div>

      <!-- simple pagination -->
      <div style="margin-top:16px; display:flex; justify-content:center; gap:8px;">
        <button class="btn secondary small" @click="prev" :disabled="page===1">Prev</button>
        <div class="text-muted">Page {{page}}</div>
        <button class="btn secondary small" @click="next" :disabled="page===totalPages">Next</button>
      </div>
    </div>
  </div>
</template>

<script>
import { ref, reactive, onMounted, computed } from 'vue'
import ProductCard from './ProductCard.vue'

export default {
  components: { ProductCard },
  props: {
    initialProducts: { type: Array, default: () => [] }
  },
  setup(props) {
    const loading = ref(true)
    const products = ref([])
    const q = ref('')
    const selectedCategory = ref('')
    const sortBy = ref('')
    const page = ref(1)
    const pageSize = 8

    const categories = ref([])

    // grab global search from Navbar via window event
    window.addEventListener('global:search', (e) => {
      q.value = e.detail || ''
      page.value = 1
    })

    async function fetchProducts() {
      loading.value = true
      try {
        // fetch all products
        const res = await fetch('https://fakestoreapi.com/products')
        const data = await res.json()
        // filter to clothing categories for this Clothing Brand theme
        const clothing = data.filter(p => p.category.includes("clothing") || p.category.toLowerCase().includes("jewelery") === false)
        products.value = clothing
        // categories
        const cats = Array.from(new Set(products.value.map(p => p.category)))
        categories.value = cats
      } catch (err) {
        console.error(err)
      } finally {
        loading.value = false
      }
    }

    onMounted(async () => {
      if (props.initialProducts && props.initialProducts.length) {
        products.value = props.initialProducts
        loading.value = false
      } else {
        await fetchProducts()
      }
    })

    // filtered products
    const filteredProducts = computed(() => {
      let out = products.value.slice()
      if (selectedCategory.value) {
        out = out.filter(p => p.category === selectedCategory.value)
      }
      if (q.value) {
        const qq = q.value.trim().toLowerCase()
        out = out.filter(p => p.title.toLowerCase().includes(qq))
      }
      if (sortBy.value === 'price-asc') {
        out.sort((a,b) => a.price - b.price)
      } else if (sortBy.value === 'price-desc') {
        out.sort((a,b) => b.price - a.price)
      }
      return out
    })

    const totalPages = computed(() => Math.max(1, Math.ceil(filteredProducts.value.length / pageSize)))

    const paginated = computed(() => {
      const start = (page.value - 1) * pageSize
      return filteredProducts.value.slice(start, start + pageSize)
    })

    function onFilter() { page.value = 1 }
    function onSort() { page.value = 1 }
    function prev(){ if(page.value > 1) page.value-- }
    function next(){ if(page.value < totalPages.value) page.value++ }

    return {
      loading, products, categories, selectedCategory, sortBy,
      filteredProducts, paginated, page, totalPages, prev, next
    }
  }
}
</script>
