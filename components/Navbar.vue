<template>
  <header class="topbar" :class="{ 'scrolled': isScrolled }">
    <div class="page-shell nav-shell">
      <NuxtLink to="#home" class="brand">Ailene D. Villa</NuxtLink>
      <nav class="nav-links" aria-label="Primary">
        <a v-for="link in navLinks" :key="link.href" :href="link.href" class="nav-link">{{ link.label }}</a>
      </nav>
    </div>
  </header>
</template>

<script setup lang="ts">
const { navLinks } = usePortfolio()
const isScrolled = ref(false)

const onScroll = () => {
  isScrolled.value = window.scrollY > 24
}

onMounted(() => {
  window.addEventListener('scroll', onScroll)
  onScroll()
})

onBeforeUnmount(() => {
  window.removeEventListener('scroll', onScroll)
})
</script>

<style scoped>
.topbar {
  position: sticky;
  top: 0;
  z-index: 10;
  padding: 18px 0;
  transition: all 0.25s ease;
}

.topbar.scrolled {
  padding: 12px 0;
  backdrop-filter: blur(14px);
  background: rgba(13, 6, 48, 0.72);
}

.nav-shell {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 18px;
}

.brand {
  font-family: 'Cormorant Garamond', serif;
  font-size: 1.35rem;
  font-weight: 700;
  letter-spacing: 0.04em;
}

.nav-links {
  display: flex;
  gap: 20px;
  flex-wrap: wrap;
}

.nav-link {
  color: var(--muted);
  font-size: 0.95rem;
}

.nav-link:hover {
  color: var(--light-accent);
}

@media (max-width: 768px) {
  .nav-shell {
    flex-direction: column;
    align-items: flex-start;
  }
}
</style>
