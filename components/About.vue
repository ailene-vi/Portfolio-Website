<template>
  <section id="about" class="section">
    <div class="page-shell about-grid">
      <SectionTitle title="About Me" description="A calm, dependable support partner with a strong eye for detail and a genuine passion for helping businesses grow." />
      <div class="about-content">
        <div class="about-image card slide-left">
          <NuxtImg src="/portfolio-photo.jfif" alt="Portfolio photo of Ailene Villa" />
        </div>
        <div class="about-copy slide-right">
          <p>I am a detail-oriented virtual assistant and IT student who enjoys creating calm, efficient systems for busy entrepreneurs. My work blends organization, communication, and creative support in a way that helps clients stay focused on growth.</p>
          <p>I bring a strong sense of responsibility, a polished communication style, and a proactive approach to every task. Whether I am handling inboxes, managing calendars, refining content, or supporting online operations, I aim to make work feel smoother and more dependable.</p>
          <div class="about-list">
            <div>
              <h3>Education</h3>
              <p>Currently pursuing studies in Information Technology with a growing focus on digital tools, web workflows, and productivity systems.</p>
            </div>
            <div>
              <h3>Experience</h3>
              <p>Hands-on experience in customer service, administrative support, and professional remote communication.</p>
            </div>
            <div>
              <h3>Values</h3>
              <p>Discretion, reliability, consistency, thoughtful communication, and a calm approach to challenges.</p>
            </div>
          </div>
          <div class="stats-grid">
            <div v-for="stat in stats" :key="stat.label" class="stat-card card">
              <strong>{{ stat.value }}</strong>
              <span>{{ stat.label }}</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
const { stats } = usePortfolio()
</script>

<style scoped>
.about-grid {
  display: grid;
  gap: 24px;
}

.about-content {
  display: grid;
  grid-template-columns: 0.85fr 1.15fr;
  gap: 30px;
  align-items: start;
}

.about-image {
  overflow: hidden;
  padding: 12px;
}

.about-image img {
  width: 100%;
  height: 100%;
  min-height: 440px;
  object-fit: cover;
  border-radius: 16px;
}

.about-copy p {
  color: var(--muted);
  margin: 0 0 14px;
}

.about-list {
  display: grid;
  gap: 16px;
  margin: 24px 0;
}

.about-list h3 {
  margin: 0 0 6px;
  font-size: 1rem;
  color: var(--light-accent);
}

.about-list p {
  margin: 0;
}

.stats-grid {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 14px;
}

.stat-card {
  padding: 18px;
  display: flex;
  flex-direction: column;
  gap: 6px;
}

.stat-card strong {
  font-size: 1.4rem;
  color: var(--light-accent);
}

.stat-card span {
  color: var(--muted);
}

@media (max-width: 1024px) {
  .about-content {
    grid-template-columns: 1fr;
  }
}

@media (max-width: 768px) {
  .stats-grid {
    grid-template-columns: 1fr;
  }
}
</style>
