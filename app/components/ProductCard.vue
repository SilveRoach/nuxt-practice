<script setup lang="ts">
import type { CartProduct } from '~/composables/useCart'

const props = defineProps<{
  product: CartProduct
}>()

const { items, addItem } = useCart()
const toast = useToast()

const productQuantity = computed(() =>
  items.value.find((item) => item.id === props.product.id)?.quantity ?? 0,
)

const addProductToCart = () => {
  if (productQuantity.value > 0) return

  addItem(props.product)
  toast.add({
    title: 'สำเร็จ!',
    description: 'สินค้าได้ถูกเพิ่มไปยังตะกร้าแล้ว',
    color: 'success',
  })
}
</script>

<template>
  <article class="product-card">
    <NuxtLink
      :to="`/products/${product.id}`"
      class="product-link"
      :title="product.title"
    >
      <img :src="product.image" :alt="product.title" />
      <h2>{{ product.title }}</h2>
    </NuxtLink>
    <div class="card-footer">
      <span class="category">{{ product.category }}</span>
      <p class="price">${{ product.price }}</p>
    </div>
    <button
      class="add-to-cart"
      type="button"
      :disabled="productQuantity > 0"
      @click="addProductToCart"
    >
      {{ productQuantity > 0 ? 'เพิ่มสินค้าแล้ว' : 'ใส่ตะกร้า' }}
    </button>
  </article>
</template>

<style scoped>
.product-card {
  box-sizing: border-box;
  display: flex;
  width: 100%;
  min-width: 0;
  aspect-ratio: 1 / 1;
  flex-direction: column;
  justify-self: stretch;
  padding: clamp(12px, 1.5vw, 20px);
  border: 1px solid #ddd;
  border-radius: 10px;
  color: #333;
  transition:
    transform 0.2s,
    box-shadow 0.2s;
}

.product-card:hover {
  transform: translateY(-5px);
  box-shadow: 0 4px 12px #ddd;
}

.product-link {
  color: inherit;
  text-decoration: none;
}

.product-link:focus-visible,
.add-to-cart:focus-visible {
  outline: 2px solid #2563eb;
  outline-offset: 3px;
}

.product-link img {
  width: 100%;
  height: clamp(90px, 10vw, 200px);
  flex: 0 0 clamp(90px, 10vw, 200px);
  object-fit: contain;
}

.product-link h2 {
  display: -webkit-box;
  min-height: 2.8em;
  margin: 4px 0;
  overflow: hidden;
  font-size: 1rem;
  line-height: 1.4;
  -webkit-box-orient: vertical;
  -webkit-line-clamp: 2;
}

.card-footer {
  display: flex;
  margin-top: auto;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
}

.category {
  min-width: 0;
  overflow: hidden;
  color: #777;
  font-size: 0.875rem;
  text-overflow: ellipsis;
  text-transform: capitalize;
  white-space: nowrap;
}

.price {
  margin: 0;
  color: #000000;
  font-weight: bold;
  text-align: right;
  white-space: nowrap;
}

.add-to-cart {
  width: 100%;
  margin-top: 12px;
  padding: 10px 12px;
  border: 0;
  border-radius: 6px;
  background: #0f682c;
  color: white;
  font: inherit;
  cursor: pointer;
}

.add-to-cart:hover {
  background: #0b5523;
}

.add-to-cart:disabled {
  background: #6b7280;
  cursor: not-allowed;
}

.add-to-cart:focus-visible {
  outline: 2px solid #2563eb;
  outline-offset: 3px;
}

@media (max-width: 480px) {
  .product-link img {
    height: clamp(70px, 25vw, 120px);
    flex-basis: clamp(70px, 25vw, 120px);
  }
}
</style>