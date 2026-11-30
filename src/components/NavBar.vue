
<script setup>
import { ref } from 'vue'

const isMenuOpen = ref(false)

function closeMenu() {
  isMenuOpen.value = false
}
</script>

<template>
  <header class="sticky top-0 z-50 w-full border-b-2 border-[#46EF77] bg-black">
    <nav class="relative mx-auto flex max-w-6xl items-center justify-between px-6 py-5">

      <!-- Logo -->
      <a
        href="#home"
        class="text-2xl font-bold text-white"
        @click="closeMenu"
      >
        Evelyne<span class="text-[#46EF77]">.</span>
      </a>

      <!-- Desktop Navigation -->
      <ul class="hidden items-center gap-8 text-sm font-bold text-white md:flex">
        <li>
          <a href="#home" class="transition-colors hover:text-[#46EF77]">
            Home
          </a>
        </li>

        <li>
          <a href="#about" class="transition-colors hover:text-[#46EF77]">
            About
          </a>
        </li>

        <li>
          <a href="#skills" class="transition-colors hover:text-[#46EF77]">
            Skills
          </a>
        </li>

        <li>
          <a href="#projects" class="transition-colors hover:text-[#46EF77]">
            Projects
          </a>
        </li>

        <li>
          <a
            href="#contact"
            class="rounded-full bg-[#46EF77] px-5 py-3 text-black transition-colors hover:bg-white"
          >
            Contact Me
          </a>
        </li>
      </ul>

      <!-- Mobile Menu Button -->
      <button
        type="button"
        class="flex h-10 w-10 items-center justify-center rounded-md border border-[#333333] text-2xl text-[#46EF77] transition-colors hover:border-[#46EF77] md:hidden"
        :aria-expanded="isMenuOpen"
        aria-controls="mobile-navigation"
        :aria-label="isMenuOpen ? 'Close navigation menu' : 'Open navigation menu'"
        @click="isMenuOpen = !isMenuOpen"
      >
        {{ isMenuOpen ? '×' : '☰' }}
      </button>

      <!-- Mobile Navigation -->
      <Transition
        enter-active-class="transition duration-200 ease-out"
        enter-from-class="opacity-0 -translate-y-2"
        enter-to-class="opacity-100 translate-y-0"
        leave-active-class="transition duration-150 ease-in"
        leave-from-class="opacity-100 translate-y-0"
        leave-to-class="opacity-0 -translate-y-2"
      >
        <ul
          v-if="isMenuOpen"
          id="mobile-navigation"
          class="absolute left-0 right-0 top-full flex flex-col gap-6 border-b border-[#46EF77] bg-black px-6 py-7 text-sm font-bold text-white shadow-xl md:hidden"
        >
          <li>
            <a href="#home" class="block transition-colors hover:text-[#46EF77]" @click="closeMenu">
              Home
            </a>
          </li>

          <li>
            <a href="#about" class="block transition-colors hover:text-[#46EF77]" @click="closeMenu">
              About
            </a>
          </li>

          <li>
            <a href="#skills" class="block transition-colors hover:text-[#46EF77]" @click="closeMenu">
              Skills
            </a>
          </li>

          <li>
            <a href="#projects" class="block transition-colors hover:text-[#46EF77]" @click="closeMenu">
              Projects
            </a>
          </li>

          <li>
            <a
              href="#contact"
              class="inline-block rounded-full bg-[#46EF77] px-5 py-3 text-black transition-colors hover:bg-white"
              @click="closeMenu"
            >
              Contact Me
            </a>
          </li>
        </ul>
      </Transition>

    </nav>
  </header>
</template>
