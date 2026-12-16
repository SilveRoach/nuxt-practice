<script setup lang="ts">
import type { CartItem } from '~/composables/useCart'

const { items, itemCount, totalPrice, removeItem, updateQuantity, clearCart } = useCart()
const { add: addToast } = useToast()

const itemToRemove = ref<CartItem | null>(null)

const confirmRemove = () => {
  if (!itemToRemove.value) return

  removeItem(itemToRemove.value.id)
  itemToRemove.value = null
}

const checkout = () => {
  clearCart()
  addToast({
    title: 'ชำระเงินเสร็จสิ้น',
    description: 'ขอบคุณที่ใช้บริการของเรา',
    color: 'success',
  })
}

</script>

<template>
    <div class="cart-title">
      <h1>ตะกร้าสินค้า ({{ itemCount }})</h1>
    </div>

  <section class="cart-page">

    <p v-if="!items.length" class="empty-cart">ยังไม่มีสินค้าในตะกร้า</p>

    <template v-else>
      <div class="cart-header">
        <span>สินค้า</span>
        <span>ราคา</span>
        <span>จำนวน</span>
        <span>รวม</span>
      </div>

      <div class="cart-items">
        <article v-for="item in items" :key="item.id" class="cart-item">
          <div class="product-info">
            <img :src="item.image" :alt="item.title" />
            <div>
              <NuxtLink :to="`/products/${item.id}`" class="item-title">
                {{ item.title }}
              </NuxtLink>
              <p class="category">{{ item.category }}</p>
            </div>
          </div>

          <div class="cart-cell unit-price">
            <span class="mobile-label">ราคา</span>
            <span>${{ item.price.toFixed(2) }}</span>
          </div>

          <div class="cart-cell quantity-cell">
            <span class="mobile-label">จำนวน</span>
            <div class="quantity-controls">
              <button
                type="button"
                :aria-label="`ลดจำนวน ${item.title}`"
                @click="updateQuantity(item.id, item.quantity - 1)"
              >
                -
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

          <div class="cart-cell item-total">
            <span class="mobile-label">รวม</span>
            <strong>${{ (item.price * item.quantity).toFixed(2) }}</strong>
            <button
              type="button"
              class="remove-button"
              @click="itemToRemove = item"
            >
              ลบ
            </button>
          </div>
        </article>
      </div>

      <ConfirmationPopup
        v-if="itemToRemove"
        :item-name="itemToRemove.title"
        @confirm="confirmRemove"
        @cancel="itemToRemove = null"
      />

      <p class="cart-total">รวมทั้งหมด: ${{ totalPrice.toFixed(2) }}</p>
      <button type="button" class="checkout-button" @click="checkout">
        ชำระเงิน
      </button>
    </template>
  </section>
</template>

<style scoped>

.cart-title {
  max-width: 1100px;
  margin: 0 auto 30px;
  padding: 0 30px;
  text-align: left;
}

.cart-page {
  max-width: 1100px;
  margin: 0 auto;
  padding: 30px;
}

.empty-cart {
  display: grid;
  min-height: 50vh;
  margin: 0;
  place-items: center;
  text-align: center;
}

.cart-items {
  display: grid;
  gap: 16px;
}

.cart-header,
.cart-item {
  display: grid;
  grid-template-columns:
    minmax(200px, 2fr)
    minmax(90px, 0.8fr)
    minmax(130px, 1fr)
    minmax(110px, 0.9fr);
  gap: 16px;
  align-items: center;
}

.cart-header {
  padding: 0 16px;
  color: #555;
  font-weight: bold;
}

.cart-header span:last-child {
  text-align: right;
}

.cart-header span:nth-child(3) {
  text-align: center;
}

.cart-item {
  gap: 20px;
  padding: 16px;
  border: 1px solid #ddd;
  border-radius: 10px;
}

.product-info {
  display: flex;
  min-width: 0;
  align-items: center;
  gap: 16px;
}

.product-info img {
  width: 90px;
  height: 90px;
  flex: 0 0 90px;
  object-fit: contain;
}

.item-title {
  color: #333;
  font-weight: bold;
}

.category {
  margin: 8px 0 0;
  color: #666;
}

.cart-cell {
  display: flex;
  align-items: center;
}

.unit-price {
  white-space: nowrap;
}

.quantity-cell {
  justify-content: center;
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
  flex-direction: column;
  align-items: flex-end;
  gap: 10px;
}

.remove-button {
  border: 0;
  background: none;
  color: #b91c1c;
  cursor: pointer;
}

.mobile-label {
  display: none;
}

.cart-total {
  margin-top: 24px;
  text-align: right;
  font-size: 1.25rem;
  font-weight: bold;
}

.checkout-button {
  display: block;
  margin: 16px 0 0 auto;
  padding: 12px 24px;
  border: 0;
  border-radius: 6px;
  background: #16a34a;
  color: white;
  font: inherit;
  cursor: pointer;
}

@media (max-width: 760px) {
  .cart-header {
    display: none;
  }

  .cart-item {
    grid-template-columns: 1fr;
    gap: 16px;
  }

  .product-info img {
    width: 64px;
    height: 64px;
    flex-basis: 64px;
  }

  .cart-cell {
    justify-content: space-between;
  }

  .mobile-label {
    display: inline;
    color: #666;
  }

  .item-total {
    flex-direction: row;
    align-items: center;
  }
}

@media (max-width: 600px) {
  .item-total {
    flex-wrap: wrap;
  }
}
</style>
