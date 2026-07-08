<template>
  <section class="section">
    <div class="page-shell">
      <SectionTitle title="Tech Stack" description="Tools I use to stay organized, responsive, and polished across day-to-day work." />
      <div class="tool-grid">
        <div v-for="tool in tools" :key="tool" class="tool-pill card">{{ tool }}</div>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
const { tools } = usePortfolio()
</script>

<style scoped>
.tool-grid {
  display: flex;
  flex-wrap: wrap;
  gap: 12px;
}

.tool-pill {
  padding: 12px 16px;
  border-radius: 999px;
  color: var(--text);
  background: rgba(255,255,255,0.05);
}
</style>
