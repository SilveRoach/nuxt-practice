<script setup>
const goToProducts = () => {
  navigateTo('/products')
}
</script>

<template>
  <div>
    <h1>ยินดีต้อนรับสู่หน้าแรก</h1>
    <p>นี่คือหน้าแรกของเว็บไซต์</p>
  </div>
  <button class="go-to-products" type="button" @click="goToProducts">
    ไปที่หน้าสินค้า
  </button>
</template>

<style scoped>

.go-to-products {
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

.go-to-products:hover {
  transform: scale(1.05);
}

.go-to-products:focus-visible {
  outline: 2px solid #2563eb;
  outline-offset: 3px;
}

</style>