<template>
  <section id="services" class="section">
    <div class="page-shell">
      <SectionTitle title="Services" description="Flexible support for entrepreneurs who want calm, reliable operations and polished digital presence." />
      <div class="services-grid">
        <article v-for="service in services" :key="service.title" class="service-card card fade-up">
          <div class="icon-pill">{{ service.icon }}</div>
          <h3>{{ service.title }}</h3>
          <p>{{ service.description }}</p>
          <ul>
            <li v-for="skill in service.skills" :key="skill">{{ skill }}</li>
          </ul>
        </article>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
const { services } = usePortfolio()
</script>

<style scoped>
.services-grid {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 18px;
}

.service-card {
  padding: 24px;
  min-height: 250px;
}

.service-card:hover {
  transform: translateY(-6px);
  border-color: rgba(202, 172, 75, 0.4);
}

.icon-pill {
  width: 48px;
  height: 48px;
  display: grid;
  place-items: center;
  border-radius: 50%;
  background: rgba(202, 172, 75, 0.16);
  font-size: 1.3rem;
  margin-bottom: 14px;
}

.service-card h3 {
  margin: 0 0 8px;
  font-size: 1.1rem;
}

.service-card p,
.service-card li {
  color: var(--muted);
}

.service-card ul {
  padding-left: 18px;
  margin: 14px 0 0;
  display: grid;
  gap: 8px;
}

@media (max-width: 768px) {
  .services-grid {
    grid-template-columns: 1fr;
  }
}
</style>
