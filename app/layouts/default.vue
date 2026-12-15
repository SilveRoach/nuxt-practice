<script setup>
const { itemCount } = useCart()
</script>

<template>
  <div>
    <header class="navbar">
      <div class="brand">
        <img
          src="https://cdn.jsdelivr.net/gh/homarr-labs/dashboard-icons/svg/nuxt-js.svg"
          alt="Nuxt"
        />
        <h2>Nuxt Practice</h2>
      </div>

      <nav>
        <NuxtLink to="/">หน้าแรก</NuxtLink>
        <NuxtLink to="/about">เกี่ยวกับเรา</NuxtLink>
        <NuxtLink to="/contact">ติดต่อเรา</NuxtLink>
        <NuxtLink to="/products">สินค้า</NuxtLink>
        <NuxtLink to="/cart" class="cart-link">
          <span class="cart-icon" aria-hidden="true"></span>
          <span>({{ itemCount }})</span>
        </NuxtLink>
      </nav>

    </header>

    <main>
      <slot />
    </main>

  </div>
</template>

<style scoped>
.navbar {
  display: flex;
  justify-content: space-between;
  align-items: center;
  background: #000000;
  color: white;
  padding: 24px 30px;
}

.brand {
  display: flex;
  align-items: center;
  gap: 10px;
}

.brand img {
  width: 36px;
  height: 36px;
}

.brand h2 {
  margin: 0;
}

nav {
  display: flex;
  gap: 25px;
}

nav a {
  color: white;
  text-decoration: none;
}

.cart-link {
  display: inline-flex;
  align-items: center;
  gap: 6px;
}

.cart-icon {
  width: 20px;
  height: 20px;
  flex: 0 0 auto;
  background-color: currentColor;
  mask: url("https://cdn.jsdelivr.net/npm/lucide-static@latest/icons/shopping-basket.svg?utm_source=chatgpt.com")
    center / contain no-repeat;
  -webkit-mask: url("https://cdn.jsdelivr.net/npm/lucide-static@latest/icons/shopping-basket.svg?utm_source=chatgpt.com")
    center / contain no-repeat;
}

nav a:hover {
  color: rgb(27, 202, 41);
}

nav a.router-link-active {
  font-weight: bold;
  text-decoration: underline;
}

main {
  padding: 30px;
}
</style>
