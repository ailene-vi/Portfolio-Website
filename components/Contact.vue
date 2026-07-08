<template>
  <section id="contact" class="section">
    <div class="page-shell">
      <div class="contact-card card">
        <div class="contact-copy">
          <p class="eyebrow">Let's work together</p>
          <h2>Ready to bring calm, organized support to your daily workflow?</h2>
          <p>I help founders and small teams stay efficient through thoughtful virtual support, polished communication, and dependable remote assistance.</p>
          <div class="contact-actions">
            <a href="mailto:ailenevilla.va@gmail.com" class="btn btn-primary">
               Email Me
                </a>
                 <a href="/Ailene_Villa_Resume.pdf" class="btn btn-secondary" download>
                   Download Resume
                   </a>
                    <button type="button" class="btn btn-secondary" @click="copyEmail">
                      Copy Email
                       </button>
                       </div>
                      </div>
                       <div class="contact-list">
                       <a v-for="item in contactDetails" :key="item.label" :href="item.href" class="contact-item">
            <span>{{ item.label }}</span>
            <strong>{{ item.value }}</strong>
          </a>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
const { contactDetails } = usePortfolio()

const copyEmail = async () => {
  await navigator.clipboard.writeText('ailenevilla.va@gmail.com')
  alert('Email copied to clipboard.')
}
</script>

<style scoped>
.contact-card {
  display: grid;
  grid-template-columns: 1.1fr 0.9fr;
  gap: 28px;
  padding: 30px;
}

.contact-copy h2 {
  font-family: 'Cormorant Garamond', serif;
  font-size: clamp(1.8rem, 2.5vw, 2.5rem);
  margin: 0 0 12px;
}

.contact-copy p {
  color: var(--muted);
  margin: 0 0 18px;
}

.contact-actions {
  display: flex;
  flex-wrap: wrap;
  gap: 12px;
}

.btn {
  border: 0;
  cursor: pointer;
  font-family: 'Inter', sans-serif;
  font-weight: 600;
}

.btn:hover {
  transform: translateY(-2px);
}

.btn-primary {
  background: linear-gradient(135deg, var(--accent), #a68a2f);
  color: #08111f;
  padding: 13px 18px;
  border-radius: 999px;
}

.btn-secondary {
  background: rgba(255,255,255,0.05);
  color: var(--text);
  padding: 13px 18px;
  border-radius: 999px;
  border: 1px solid rgba(255,255,255,0.08);
}

.contact-list {
  display: grid;
  gap: 12px;
}

.contact-item {
  display: flex;
  flex-direction: column;
  gap: 4px;
  padding: 14px 16px;
  border-radius: 14px;
  background: rgba(255,255,255,0.05);
  border: 1px solid rgba(255,255,255,0.08);
}

.contact-item span {
  font-size: 0.86rem;
  color: var(--neutral);
  text-transform: uppercase;
  letter-spacing: 0.12em;
}

.contact-item strong {
  font-size: 1rem;
}

@media (max-width: 768px) {
  .contact-card {
    grid-template-columns: 1fr;
  }
}
</style>
