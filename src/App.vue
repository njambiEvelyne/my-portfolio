
<script setup>
import NavBar from './components/NavBar.vue'
import HeroSection from './components/HeroSection.vue'
import AboutSection from './components/AboutSection.vue'
import SkillsSection from './components/SkillsSection.vue'
import ProjectsSection from './components/ProjectsSection.vue'
import ContactSection from './components/ContactSection.vue'
import FooterSection from './components/FooterSection.vue'
import ParticleBackground from './components/ParticleBackground.vue'
</script>

<template>
  <div class="relative min-h-screen bg-black text-white">

    <!-- Animated background -->
    <ParticleBackground />

    <!-- Website content -->
    <div class="relative z-10">
      <NavBar />

      <main>
        <HeroSection />
        <AboutSection />
        <SkillsSection />
        <ProjectsSection />
        <ContactSection />
      </main>

      <FooterSection />
    </div>

  </div>
</template>
