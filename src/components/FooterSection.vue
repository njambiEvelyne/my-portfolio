
<template>
  <footer class="border-t border-[#222222] bg-black px-6 py-10">

    <div class="mx-auto max-w-6xl">

      <!-- Footer content -->
      <div class="flex flex-col items-center justify-between gap-8 md:flex-row">

        <!-- Brand -->
        <div class="text-center md:text-left">
          <a href="#home" class="text-3xl font-extrabold text-white">
            Evelyne<span class="text-[#46EF77]">.</span>
          </a>

          <p class="mt-3 max-w-sm text-sm leading-6 text-[#BDBDBD]">
            Building reliable, functional and user-friendly
            digital solutions through technology.
          </p>
        </div>

        <!-- Navigation links -->
        <div class="flex flex-wrap justify-center gap-6 text-sm font-medium">
          <a href="#home" class="text-white transition hover:text-[#46EF77]">
            Home
          </a>

          <a href="#about" class="text-white transition hover:text-[#46EF77]">
            About
          </a>

          <a href="#skills" class="text-white transition hover:text-[#46EF77]">
            Skills
          </a>

          <a href="#projects" class="text-white transition hover:text-[#46EF77]">
            Projects
          </a>

          <a href="#contact" class="text-white transition hover:text-[#46EF77]">
            Contact
          </a>
        </div>

      </div>

      <!-- Divider -->
      <div class="my-8 border-t border-[#222222]"></div>

      <!-- Copyright -->
      <div class="flex flex-col items-center justify-between gap-3 text-center sm:flex-row">

        <p class="text-sm text-[#BDBDBD]">
          © {{ new Date().getFullYear() }} Evelyne Ng'ang'a.
          All rights reserved.
        </p>

        <a
          href="#home"
          class="text-sm font-semibold text-[#46EF77] transition hover:text-white"
        >
          Back to top ↑
        </a>

      </div>

    </div>

  </footer>
</template>
