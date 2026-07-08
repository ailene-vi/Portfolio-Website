<template>
  <section id="home" class="hero section">
    <div class="page-shell hero-grid">
      <div class="hero-copy fade-up">
        <p class="eyebrow">{{ heroContent.eyebrow }}</p>
        <h1>{{ heroContent.title }}</h1>
        <p class="intro">{{ heroContent.intro }}</p>
        <p class="summary">{{ heroContent.summary }}</p>
        <div class="hero-actions">
          <a href="#contact" class="btn btn-primary">{{ heroContent.primaryCta }}</a>
          <a href="#services" class="btn btn-secondary">{{ heroContent.secondaryCta }}</a>
        </div>
        <div class="contact-list">
          <a v-for="item in contactDetails" :key="item.label" :href="item.href" class="contact-pill">
            <span class="contact-label">{{ item.label }}</span>
            <span>{{ item.value }}</span>
          </a>
        </div>
      </div>
      <div class="hero-visual slide-right">
        <div class="orb orb-one"></div>
        <div class="orb orb-two"></div>
        <div class="image-card card">
<NuxtImg src="/hero-section.png" alt="Photo" />
          <div class="floating-stack">
            <div v-for="item in heroHighlights" :key="item.label" class="floating-chip">
              <span>{{ item.icon }}</span> {{ item.label }}
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
const { heroContent, heroHighlights, contactDetails } = usePortfolio()
</script>

<style scoped>
.hero {
  padding-top: 40px;
}

.hero-grid {
  display: grid;
  grid-template-columns: 1.1fr 0.95fr;
  gap: 48px;
  align-items: center;
}

.eyebrow {
  display: inline-block;
  padding: 8px 12px;
  border-radius: 999px;
  background: rgba(202, 172, 75, 0.16);
  color: var(--light-accent);
  text-transform: uppercase;
  letter-spacing: 0.16em;
  font-size: 0.8rem;
  margin-bottom: 16px;
}

h1 {
  font-family: 'Cormorant Garamond', serif;
  font-size: clamp(2.2rem, 4vw, 3.7rem);
  line-height: 1.05;
  margin: 0 0 16px;
}

.intro,
.summary {
  color: var(--muted);
  font-size: 1.02rem;
  margin: 0 0 14px;
}

.hero-actions {
  display: flex;
  flex-wrap: wrap;
  gap: 14px;
  margin: 28px 0 22px;
}

.btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  padding: 13px 22px;
  border-radius: 999px;
  font-weight: 600;
  font-family: 'Inter', sans-serif;
}

.btn:hover {
  transform: translateY(-2px);
}

.btn-primary {
  background: linear-gradient(135deg, var(--accent), #a68a2f);
  color: #08111f;
}

.btn-secondary {
  border: 1px solid var(--border);
  color: var(--text);
  background: rgba(255, 255, 255, 0.04);
}

.contact-list {
  display: grid;
  gap: 10px;
  margin-top: 18px;
}

.contact-pill {
  display: flex;
  justify-content: space-between;
  gap: 16px;
  padding: 12px 14px;
  border-radius: 14px;
  background: rgba(255, 255, 255, 0.06);
  color: var(--muted);
  border: 1px solid rgba(255, 255, 255, 0.08);
}

.contact-label {
  color: var(--light-accent);
}

.hero-visual {
  position: relative;
  min-height: 500px;
}

.image-card {
  position: relative;
  overflow: hidden;
  padding: 12px;
}

.image-card img {
  width: 100%;
  height: 560px;
  object-fit: cover;
  border-radius: 16px;
}

.floating-stack {
  position: absolute;
  bottom: 24px;
  left: 24px;
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
  max-width: 80%;
}

.floating-chip {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  padding: 10px 12px;
  border-radius: 999px;
  background: rgba(8, 17, 31, 0.84);
  color: #f6f9ff;
  font-size: 0.92rem;
  border: 1px solid rgba(255,255,255,0.08);
  backdrop-filter: blur(10px);
}

.orb {
  position: absolute;
  border-radius: 50%;
  filter: blur(22px);
  opacity: 0.55;
}

.orb-one {
  width: 220px;
  height: 220px;
  background: rgba(202, 172, 75, 0.3);
  top: -32px;
  right: -20px;
}

.orb-two {
  width: 160px;
  height: 160px;
  background: rgba(139, 190, 178, 0.28);
  bottom: -20px;
  left: -40px;
}

@media (max-width: 1024px) {
  .hero-grid {
    grid-template-columns: 1fr;
  }

  .hero-visual {
    min-height: 420px;
  }
}

@media (max-width: 768px) {
  .hero-actions {
    flex-direction: column;
    align-items: stretch;
  }

  .image-card img {
    height: 420px;
  }
}
</style>
