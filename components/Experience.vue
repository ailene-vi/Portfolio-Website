<template>
  <section class="section">
    <div class="page-shell">
      <SectionTitle title="Experience" description="A professional foundation built through service, organization, and dependable day-to-day support." />
      <div class="timeline">
        <article v-for="item in experiences" :key="item.role" class="timeline-card card fade-up">
          <div class="timeline-dot"></div>
          <div>
            <p class="timeline-role">{{ item.role }}</p>
            <h3>{{ item.company }}</h3>
            <p class="timeline-duration">{{ item.duration }}</p>
            <ul>
              <li v-for="responsibility in item.responsibilities" :key="responsibility">{{ responsibility }}</li>
            </ul>
          </div>
        </article>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
const { experiences } = usePortfolio()
</script>

<style scoped>
.timeline {
  display: grid;
  gap: 18px;
  position: relative;
  padding-left: 18px;
}

.timeline::before {
  content: '';
  position: absolute;
  left: 6px;
  top: 0;
  bottom: 0;
  width: 2px;
  background: linear-gradient(180deg, var(--accent), rgba(255,255,255,0.08));
}

.timeline-card {
  position: relative;
  padding: 24px 24px 24px 28px;
  margin-left: 10px;
}

.timeline-dot {
  position: absolute;
  left: -18px;
  top: 26px;
  width: 12px;
  height: 12px;
  border-radius: 50%;
  background: var(--accent);
  box-shadow: 0 0 0 4px rgba(202,172,75,0.2);
}

.timeline-role {
  color: var(--light-accent);
  margin: 0 0 6px;
  font-size: 0.94rem;
  text-transform: uppercase;
  letter-spacing: 0.12em;
}

.timeline-card h3 {
  margin: 0 0 6px;
}

.timeline-duration {
  margin: 0 0 12px;
  color: var(--neutral);
}

.timeline-card ul {
  margin: 0;
  padding-left: 18px;
  display: grid;
  gap: 8px;
  color: var(--muted);
}
</style>
