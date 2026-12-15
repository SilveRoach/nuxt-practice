<script setup lang="ts">
import type { CartProduct } from '~/composables/useCart'

defineProps<{
  product: CartProduct
}>()

const { addItem } = useCart()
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
    <p class="price">${{ product.price }}</p>
  </article>
</template>

<style scoped>
.product-card {
  box-sizing: border-box;
  display: flex;
    width: 100%;
    max-width: 320px;
    min-width: 0;
    aspect-ratio: 1 / 1;
    height: auto;
  flex-direction: column;
  justify-self: center;
  padding: 20px;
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
  height: 180px;
  flex: 0 0 180px;
  object-fit: contain;
}

.product-link h2 {
  display: -webkit-box;
  min-height: 2.8em;
  overflow: hidden;
  font-size: 1rem;
  line-height: 1.4;
  -webkit-box-orient: vertical;
  -webkit-line-clamp: 2;
}

.price {
  margin-top: auto;
  color: #000000;
  font-weight: bold;
  margin-top: auto;
  text-align: right;
}

.add-to-cart {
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
</style>