<template>
  <footer class="footer">
    <div class="page-shell footer-shell">
      <p>© 2026 Ailene D. Villa. All rights reserved.</p>
      <p>Built with Nuxt 4 • Vue 3 • Designed for premium client experiences</p>
      <a href="#home" class="back-to-top">Back to top ↑</a>
    </div>
  </footer>
</template>

<style scoped>
.footer {
  padding: 30px 0 40px;
  border-top: 1px solid rgba(255,255,255,0.08);
  margin-top: 24px;
}

.footer-shell {
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 16px;
  flex-wrap: wrap;
}

.footer p {
  margin: 0;
  color: var(--muted);
  font-size: 0.95rem;
}

.back-to-top {
  color: var(--light-accent);
}

.back-to-top:hover {
  transform: translateY(-2px);
}

@media (max-width: 768px) {
  .footer-shell {
    flex-direction: column;
    align-items: flex-start;
  }
}
</style>
