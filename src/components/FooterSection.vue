
<template>
  <footer class="relative border-t border-[#222222] bg-black px-6 py-8">
    <div
      class="relative z-10 mx-auto flex max-w-6xl flex-col items-center justify-between gap-5 sm:flex-row"
    >
      <!-- Brand -->
      <a
        href="#home"
        class="text-2xl font-extrabold text-white transition hover:text-[#46EF77]"
      >
        Evelyne<span class="text-[#46EF77]">.</span>
      </a>

      <!-- Copyright -->
      <p class="text-center text-sm text-[#BDBDBD]">
        © {{ new Date().getFullYear() }} Evelyne Ng'ang'a.
        All rights reserved.
      </p>

      <!-- Back to top -->
      <a
        href="#home"
        class="text-sm font-semibold text-[#46EF77] transition hover:text-white"
      >
        Back to top ↑
      </a>
    </div>
  </footer>
</template>
