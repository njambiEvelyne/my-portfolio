
<template>
  <footer class="border-t border-[#222222] bg-black px-6 py-8">
    <div
      v-reveal="0"
      class="mx-auto flex max-w-6xl flex-col items-center justify-between gap-5 sm:flex-row"
    >
      <a href="#home" class="text-2xl font-extrabold text-white">
        Evelyne<span class="text-[#46EF77]">.</span>
      </a>

      <p class="text-center text-sm text-[#BDBDBD]">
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
  </footer>
</template>
