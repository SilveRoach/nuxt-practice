
<template>
  <div>
    <header class="navbar">
      <h2>Nuxt Practice</h2>

      <nav>
        <NuxtLink to="/">หน้าแรก</NuxtLink>
        <NuxtLink to="/about">เกี่ยวกับเรา</NuxtLink>
        <NuxtLink to="/contact">ติดต่อเรา</NuxtLink>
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
  background: #0f682c;
  color: white;
  padding: 15px 30px;
}

nav {
  display: flex;
  gap: 25px;
}

nav a {
  color: white;
  text-decoration: none;
}

nav a:hover {
  color: #facc15;
}

nav a.router-link-active {
  font-weight: bold;
  text-decoration: underline;
}

main {
  padding: 30px;
}
</style>
