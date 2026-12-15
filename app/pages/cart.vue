<script setup lang="ts">
const { items, itemCount, totalPrice, removeItem, updateQuantity } = useCart()
</script>

<template>
    <div>
      <h1>ตะกร้าสินค้า ({{ itemCount }})</h1>
    </div>

  <section class="cart-page">

    <p v-if="!items.length">ยังไม่มีสินค้าในตะกร้า</p>

    <template v-else>
      <div class="cart-items">
        <article v-for="item in items" :key="item.id" class="cart-item">
          <img :src="item.image" :alt="item.title" />

          <div class="item-info">
            <NuxtLink :to="`/products/${item.id}`" class="item-title">
              {{ item.title }}
            </NuxtLink>
            <p>${{ item.price.toFixed(2) }} ต่อชิ้น</p>

            <div class="quantity-controls">
              <button
                type="button"
                :aria-label="`ลดจำนวน ${item.title}`"
                @click="updateQuantity(item.id, item.quantity - 1)"
              >
                −
              </button>
              <span>{{ item.quantity }}</span>
              <button
                type="button"
                :aria-label="`เพิ่มจำนวน ${item.title}`"
                @click="updateQuantity(item.id, item.quantity + 1)"
              >
                +
              </button>
            </div>
          </div>

          <div class="item-total">
            <strong>${{ (item.price * item.quantity).toFixed(2) }}</strong>
            <button
              type="button"
              class="remove-button"
              @click="removeItem(item.id)"
            >
              ลบ
            </button>
          </div>
        </article>
      </div>

      <p class="cart-total">รวมทั้งหมด: ${{ totalPrice.toFixed(2) }}</p>
    </template>
  </section>
</template>

<style scoped>
.cart-page {
  max-width: 900px;
  margin: 0 auto;
  padding: 30px;
}

.cart-items {
  display: grid;
  gap: 16px;
}

.cart-item {
  display: flex;
  align-items: center;
  gap: 20px;
  padding: 16px;
  border: 1px solid #ddd;
  border-radius: 10px;
}

.cart-item img {
  width: 90px;
  height: 90px;
  flex: 0 0 90px;
  object-fit: contain;
}

.item-info {
  flex: 1;
}

.item-title {
  color: #333;
  font-weight: bold;
}

.item-info p {
  color: #666;
}

.quantity-controls {
  display: flex;
  align-items: center;
  gap: 12px;
}

.quantity-controls button {
  width: 32px;
  height: 32px;
  border: 1px solid #bbb;
  border-radius: 6px;
  background: white;
  font-size: 1.2rem;
  cursor: pointer;
}

.item-total {
  display: grid;
  justify-items: end;
  gap: 12px;
}

.remove-button {
  border: 0;
  background: none;
  color: #b91c1c;
  cursor: pointer;
}

.cart-total {
  margin-top: 24px;
  text-align: right;
  font-size: 1.25rem;
  font-weight: bold;
}

@media (max-width: 600px) {
  .cart-item {
    flex-wrap: wrap;
    gap: 12px;
  }

  .cart-item img {
    width: 64px;
    height: 64px;
    flex-basis: 64px;
  }

  .item-total {
    width: 100%;
    grid-auto-flow: column;
    justify-content: space-between;
    align-items: center;
  }
}
</style>
