<script setup>
const route = useRoute()
const { data: product, pending, error } = await useFetch(`https://fakestoreapi.com/products/${route.params.id}`)
const { addItem } = useCart()
</script>

<template>
  <section class="container">
    <NuxtLink to="/products" class="back-link">← กลับไปหน้ารายการสินค้า</NuxtLink>

    <p v-if="pending">กำลังโหลดรายละเอียดสินค้า...</p>
    <p v-else-if="error">ไม่สามารถโหลดรายละเอียดสินค้าได้ กรุณาลองใหม่อีกครั้ง</p>
    <p v-else-if="!product">ไม่พบสินค้านี้</p>

    <article v-else class="product-detail">
      <img :src="product.image" :alt="product.title" />

      <div>
        <p class="category">{{ product.category }}</p>
        <h1>{{ product.title }}</h1>
        <p class="price">${{ product.price }}</p>
        <p class="description">{{ product.description }}</p>
        <button class="add-to-cart" type="button" @click="addItem(product)">
          ใส่ตะกร้า
        </button>
        <p v-if="product.rating">
          คะแนน: {{ product.rating.rate }} / 5 ({{ product.rating.count }} รีวิว)
        </p>
      </div>
    </article>
  </section>
</template>

<style scoped>
.container {
  padding: 30px;
}

.back-link {
  display: inline-block;
  margin-bottom: 24px;
  color: #2563eb;
}

.product-detail {
  display: grid;
  grid-template-columns: minmax(200px, 1fr) minmax(250px, 2fr);
  gap: 36px;
  align-items: start;
}

.product-detail img {
  width: 100%;
  max-height: 420px;
  object-fit: contain;
}

.category {
  color: #666;
  text-transform: capitalize;
}

.price {
  color: #2563eb;
  font-size: 1.5rem;
  font-weight: bold;
}

.description {
  line-height: 1.6;
}

.add-to-cart {
  padding: 10px 16px;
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

.add-to-cart:focus-visible {
  outline: 2px solid #2563eb;
  outline-offset: 3px;
}

@media (max-width: 600px) {
  .product-detail {
    grid-template-columns: 1fr;
  }
}
</style>
