<template>
  <section class="section">
    <div class="page-shell">
      <SectionTitle title="Remote Work Ready" description="The systems and setup needed to keep work smooth, dependable, and professional from anywhere." />
      <div class="feature-grid">
        <article v-for="feature in remoteWorkFeatures" :key="feature.title" class="feature-card card">
          <h3>{{ feature.title }}</h3>
          <p>{{ feature.description }}</p>
        </article>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
const { remoteWorkFeatures } = usePortfolio()
</script>

<style scoped>
.feature-grid {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 16px;
}

.feature-card {
  padding: 20px;
}

.feature-card h3 {
  margin: 0 0 8px;
  color: var(--light-accent);
}

.feature-card p {
  margin: 0;
  color: var(--muted);
}

@media (max-width: 768px) {
  .feature-grid {
    grid-template-columns: 1fr;
  }
}
</style>
