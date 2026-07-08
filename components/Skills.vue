<template>
  <section class="section">
    <div class="page-shell">
      <SectionTitle title="Skills" description="A blend of administrative precision, creative polish, and dependable digital support." />
      <div class="skills-stack">
        <div v-for="group in skills" :key="group.category" class="skill-group card">
          <h3>{{ group.category }}</h3>
          <div class="badge-row">
            <span v-for="item in group.items" :key="item" class="badge">{{ item }}</span>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
const { skills } = usePortfolio()
</script>

<style scoped>
.skills-stack {
  display: grid;
  gap: 16px;
}

.skill-group {
  padding: 22px 24px;
}

.skill-group h3 {
  margin: 0 0 14px;
  color: var(--light-accent);
}

.badge-row {
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
}

.badge {
  display: inline-flex;
  padding: 9px 12px;
  border-radius: 999px;
  background: rgba(255, 255, 255, 0.05);
  color: var(--text);
  border: 1px solid rgba(255,255,255,0.08);
}
</style>
