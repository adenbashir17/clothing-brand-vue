<template>
  <div class="cart-item">
    <img :src="item.image" :alt="item.title" />
    <div style="flex:1;">
      <div style="display:flex; justify-content:space-between; align-items:center;">
        <div>
          <h4 style="margin:0">{{ item.title }}</h4>
          <div class="text-muted" style="font-size:13px">Unit price: ${{ item.price.toFixed(2) }}</div>
        </div>
        <div style="text-align:right;">
          <div style="font-weight:700">${{ (item.price * item.quantity).toFixed(2) }}</div>
          <button @click="remove" class="btn secondary small" style="margin-top:8px">Remove</button>
        </div>
      </div>

      <div style="margin-top:10px; display:flex; gap:8px; align-items:center;">
        <label class="text-muted">Qty</label>
        <input class="qty-input" type="number" min="1" v-model.number="localQty" @change="update" />
      </div>
    </div>
  </div>
</template>

<script>
import { ref, watch } from 'vue'
import { useCart } from '../store/cart'

export default {
  props: { item: { type: Object, required: true } },
  setup(props) {
    const { updateQuantity, removeFromCart } = useCart()
    const localQty = ref(props.item.quantity)

    watch(() => props.item.quantity, (v) => {
      localQty.value = v
    })

    function update() {
      if (localQty.value <= 0) localQty.value = 1
      updateQuantity(props.item.id, localQty.value)
    }
    function remove() {
      removeFromCart(props.item.id)
    }
    return { localQty, update, remove }
  }
}
</script>
