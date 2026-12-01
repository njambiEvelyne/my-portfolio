
<script setup>
import profileImage from '../assets/images/my-photo.png'
</script>

<template>
  <section
    id="home"
    class="flex min-h-[85vh] items-center bg-black"
  >
    <div
      class="mx-auto grid w-full max-w-6xl grid-cols-1 items-center gap-12 px-6 py-20 md:grid-cols-2"
    >

      <!-- Introduction -->
      <div>

        <p
          v-reveal="0"
          class="mb-4 text-lg font-semibold tracking-widest text-[#46EF77]"
        >
          HELLO, I'M
        </p>

        <h1
          v-reveal="120"
          class="text-5xl font-extrabold leading-tight text-white sm:text-6xl"
        >
          Evelyne
          <span class="text-[#46EF77]">Ng'ang'a</span>
        </h1>

        <h2
          v-reveal="220"
          class="mt-5 text-2xl font-bold text-white sm:text-3xl"
        >
          Software Developer
        </h2>

        <p
          v-reveal="320"
          class="mt-6 max-w-lg text-lg leading-8 text-[#BDBDBD]"
        >
          I build functional and user-friendly web applications, turning ideas
          into practical digital solutions.
        </p>

        <!-- Buttons -->
        <div
          v-reveal="420"
          class="mt-9 flex flex-wrap gap-4"
        >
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
      <div
        v-reveal="250"
        class="flex justify-center"
      >
        <div
          class="hero-photo flex h-72 w-72 items-center justify-center rounded-full bg-[#46EF77] p-2 sm:h-96 sm:w-96"
        >
          <div
            class="h-full w-full overflow-hidden rounded-full border-4 border-black bg-[#101010]"
          >
            <img
              :src="profileImage"
              alt="Portrait of Evelyne Ng'ang'a"
              class="h-full w-full scale-125 object-contain"
            />
          </div>
        </div>
      </div>

    </div>
  </section>
</template>
