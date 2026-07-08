<template>
  <section class="section">
    <div class="page-shell">
      <SectionTitle title="Certifications" description="Continuing to grow with focused training in digital tools and professional support skills." />
      <div class="cert-grid">
        <div v-for="cert in certifications" :key="cert" class="cert-pill card">{{ cert }}</div>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
const { certifications } = usePortfolio()
</script>

<style scoped>
.cert-grid {
  display: flex;
  flex-wrap: wrap;
  gap: 12px;
}

.cert-pill {
  padding: 12px 16px;
  border-radius: 999px;
  color: var(--text);
  background: rgba(255,255,255,0.05);
}
</style>
