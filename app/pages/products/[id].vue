<script setup>
const route = useRoute()
const { data: product, pending, error } = await useLazyFetch(`https://fakestoreapi.com/products/${route.params.id}`)
const { items, addItem } = useCart()
const toast = useToast()
const router = useRouter()

const goBack = () => {
  if (window.history.state?.back) {
    router.back()
  } else {
    router.push('/products')
  }
}

const productQuantity = computed(() =>
  items.value.find((item) => item.id === product.value?.id)?.quantity ?? 0,
)

const addProductToCart = () => {
  if (!product.value) return

  addItem(product.value)
  toast.add({
    title: 'Success!',
    description: 'Product added to cart.',
    color: 'success',
  })
}

const starStates = computed(() => {
  const rating = Number(product.value?.rating?.rate ?? 0)
  const roundedRating = Math.round(rating * 2) / 2

  return Array.from({ length: 5 }, (_, index) => {
    const position = index + 1

    if (roundedRating >= position) return 'full'
    if (roundedRating >= position - 0.5) return 'half'
    return 'empty'
  })
})
</script>

<template>
  <section class="container">
    <button class="back-link" type="button" @click="goBack">
      ← กลับไปหน้าก่อนหน้า
    </button>

    <div v-if="pending" class="product-detail skeleton" aria-busy="true">
      <div class="skeleton-image"></div>
       <div class="skeleton-info">
        <div class="skeleton-line skeleton-category"></div>
        <div class="skeleton-line skeleton-title"></div>
        <div class="skeleton-line skeleton-price"></div>
       <div class="skeleton-line skeleton-description"></div>
      </div>
    </div>

    <p v-else-if="error">ไม่สามารถโหลดรายละเอียดสินค้าได้ กรุณาลองใหม่อีกครั้ง</p>
    <p v-else-if="!product">ไม่พบสินค้านี้</p>

    <article v-else class="product-detail">
      <img :src="product.image" :alt="product.title" />

      <div class="product-info">
        <p class="category">{{ product.category }}</p>
        <h1>{{ product.title }}</h1>
        <p class="price">${{ product.price }}</p>
        <p class="description">{{ product.description }}</p>

        <div v-if="product.rating" class="rating">
          <span
            class="stars"
            role="img"
            :aria-label="`คะแนน ${product.rating.rate} จาก 5`"
          >
            <span
              v-for="(state, index) in starStates"
              :key="index"
              class="star"
              :class="state"
              aria-hidden="true"
            >★</span>
          </span>
          <span>
            {{ product.rating.rate }} / 5 ({{ product.rating.count }} รีวิว)
          </span>
        </div>

        <button
          class="add-to-cart"
          type="button"
          :disabled="productQuantity > 0"
          @click="addProductToCart"
        >
          {{ productQuantity > 0 ? 'เพิ่มสินค้าแล้ว' : 'ใส่ตะกร้า' }}
        </button>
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
  padding: 10px 16px;
  border: 1px solid #000;
  border-radius: 4px;
  background: #000;
  color: #fff;
  font: inherit;
  cursor: pointer;
  transition: transform 0.2s ease;
}

.back-link:hover {
  transform: scale(1.05);
}

.back-link:focus-visible {
  outline: 2px solid #2563eb;
  outline-offset: 3px;
}

.product-detail {
  display: grid;
  grid-template-columns: minmax(0, 1fr) minmax(0, 1fr);
  gap: 36px;
  align-items: stretch;
  margin-top: 36px;
}

.product-detail img {
  width: 100%;
  max-height: 420px;
  object-fit: contain;
}

.product-info {
  display: flex;
  flex-direction: column;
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

.rating {
  display: flex;
  align-items: center;
  gap: 8px;
  margin-top: 16px;
}

.stars {
  display: inline-flex;
}

.star {
  font-size: 1.4rem;
  line-height: 1;
}

.star.full {
  color: #facc15;
}

.star.empty {
  color: #d1d5db;
}

.star.half {
  color: transparent;
  background: linear-gradient(90deg, #facc15 50%, #d1d5db 50%);
  background-clip: text;
  -webkit-background-clip: text;
}

.add-to-cart {
  width: 100%;
  margin-top: auto;
  padding: 14px 18px;
  border: 0;
  border-radius: 12px;
  background: #0f682c;
  color: white;
  font: inherit;
  cursor: pointer;
  transition: background-color 0.2s ease;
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

@media (max-width: 600px) {
  .product-detail {
    grid-template-columns: 1fr;
  }
}

.skeleton-image,
.skeleton-line {
  background: #e5e7eb;
  border-radius: 6px;
  animation: pulse 1.5s ease-in-out infinite;
}

.skeleton-image {
  min-height: 300px;
}

.skeleton-info {
  display: flex;
  flex-direction: column;
  gap: 16px;
}

.skeleton-line {
  height: 18px;
}

.skeleton-category { width: 30%; }
.skeleton-title { width: 80%; height: 32px; }
.skeleton-price { width: 25%; height: 24px; }
.skeleton-description { width: 100%; height: 100px; }

@keyframes pulse {
  50% { opacity: 0.45; }
}

</style>
