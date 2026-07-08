<template>
  <div>
    <Navbar />
    <main id="home">
      <Hero />
      <About />
      <Services />
      <Skills />
      <TechStack />
      <Experience />
      <Certifications />
      <RemoteWork />
      <Contact />
    </main>
    <Footer />
  </div>
</template>

<script setup lang="ts">
useHead({
  title: 'Ailene D. Villa | Virtual Assistant & IT Student',
  meta: [
    { name: 'description', content: 'Premium one-page portfolio for Ailene D. Villa, a virtual assistant and IT student offering administrative support, creative assistance, and remote productivity help.' },
    { property: 'og:title', content: 'Ailene D. Villa | Virtual Assistant & IT Student' },
    { property: 'og:description', content: 'Elegant one-page portfolio showcasing virtual assistant services, experience, and remote work readiness.' },
    { property: 'og:type', content: 'website' },
    { property: 'og:image', content: 'https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&w=1200&q=80' },
    { name: 'twitter:card', content: 'summary_large_image' },
    { name: 'twitter:title', content: 'Ailene D. Villa | Virtual Assistant & IT Student' },
    { name: 'twitter:description', content: 'Elegant one-page portfolio showcasing virtual assistant services, experience, and remote work readiness.' },
    { name: 'twitter:image', content: 'https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&w=1200&q=80' }
  ],
  link: [
    { rel: 'icon', type: 'image/svg+xml', href: '/favicon.svg' }
  ]
})
</script>
