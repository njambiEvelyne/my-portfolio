<script setup>
import profileImage from '../assets/images/my-photo.png'
</script>

<template>
  <section
    id="home"
    class="min-h-[85vh] bg-black flex items-center"
  >
    <div
      class="mx-auto grid w-full max-w-6xl grid-cols-1 items-center gap-12 px-6 py-20 md:grid-cols-2"
    >

      <!-- Introduction -->
      <div>
        <p class="mb-4 text-lg font-semibold tracking-widest text-[#46EF77]">
          HELLO, I'M
        </p>

        <h1 class="text-5xl font-extrabold leading-tight text-white sm:text-6xl">
          Evelyne
          <span class="text-[#46EF77]">Ng'ang'a</span>
        </h1>

        <h2 class="mt-5 text-2xl font-bold text-white sm:text-3xl">
          Software Developer
        </h2>

        <p class="mt-6 max-w-lg text-lg leading-8 text-[#BDBDBD]">
          I am a passionate technology enthusiast with a background in
          software engineering and a growing focus on software development.
          I enjoy building functional, reliable and user-friendly
          digital solutions.
        </p>

        <!-- Buttons -->
        <div class="mt-9 flex flex-wrap gap-4">
          <a
            href="#projects"
            class="rounded-full bg-[#46EF77] px-7 py-3 font-bold text-black transition hover:bg-white"
          >
            View My Work
          </a>

          <a
            href="#contact"
            class="rounded-full border-2 border-[#46EF77] px-7 py-3 font-bold text-[#46EF77] transition hover:bg-[#46EF77] hover:text-black"
          >
            Contact Me
          </a>
        </div>
      </div>

      <!-- Profile Image -->
      <div class="flex justify-center">
        <div
          class="flex h-72 w-72 items-center justify-center rounded-full bg-[#46EF77] p-2 sm:h-96 sm:w-96"
        >
          <div
            class="flex h-full w-full items-center justify-center overflow-hidden rounded-full border-4 border-black bg-[#101010]"
          >
            <span class="text-7xl font-bold text-[#46EF77]">
                <div class="flex justify-center items-center">
  <div class="relative flex h-72 w-72 items-center justify-center sm:h-96 sm:w-96">
    <div class="absolute inset-0 rounded-full border-4 border-[#46EF77]"></div>

    <img
      :src="profileImage"
      alt="Evelyne Ng'ang'a"
      class="relative z-10 h-full w-full object-contain scale-125"
    />
  </div>
</div>
  
  
            </span>
          </div>
        </div>
      </div>

    </div>
  </section>
</template>
