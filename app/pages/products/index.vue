<script setup>
const { data: products, pending, error } = await useFetch("https://fakestoreapi.com/products");

const searchQuery = ref("");

const filteredProducts = computed(() => {
  const query = searchQuery.value.trim().toLowerCase();

  return (products.value ?? []).filter((product) =>
    product.title.toLowerCase().includes(query),
  );
});

</script>



<template>
    <div class="product-page">
      <h1>รายการสินค้า</h1>
    </div>

  <section class="container">

    <input
      id="product-search"
      v-model="searchQuery"
      class="search-input"
      type="search"
      placeholder="พิมพ์ชื่อสินค้า..."
    />

    <p v-if="pending">กำลังโหลดสินค้า...</p>
    <p v-else-if="error">ไม่สามารถโหลดสินค้าได้ กรุณาลองใหม่อีกครั้ง</p>
    <p v-else-if="!products?.length">ไม่พบสินค้า</p>
    <p v-else-if="!filteredProducts.length">ไม่พบสินค้าที่ตรงกับคำค้นหา</p>

    <div v-else class="product-grid">
      <ProductCard
        v-for="product in filteredProducts"
        :key="product.id"
        :product="product"
      />
    </div>
  </section>
</template>

<style scoped>
.container {
  padding: 120px;
}

.product-page {
  text-align: center;
}

.search-label {
  display: block;
  margin-bottom: 8px;
  font-weight: bold;
}

.search-input {
  display: block;
  width: 100%;
  max-width: 520px;
  margin: 0 auto 24px;
  padding: 12px 14px;
  border: 1px solid #bbb;
  border-radius: 8px;
  font: inherit;
}

.product-grid {
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: 32px;
  box-sizing: border-box;
  padding: 20px 5%;
}

@media (max-width: 1024px) {
  .product-grid {
    grid-template-columns: repeat(3, minmax(0, 1fr));
  }
}

@media (max-width: 768px) {
  .product-grid {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
}

@media (max-width: 480px) {
  .product-grid {
    grid-template-columns: minmax(0, 1fr);
  }
}
</style>
