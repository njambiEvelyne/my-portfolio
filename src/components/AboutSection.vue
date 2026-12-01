
<template>
  <section
    id="about"
    class="scroll-mt-20 bg-black px-6 py-24"
  >
    <div class="mx-auto max-w-6xl">

      <!-- Section heading -->
      <div class="mb-12">
        <p
          v-reveal="0"
          class="mb-3 text-sm font-bold tracking-[0.3em] text-[#46EF77]"
        >
          GET TO KNOW ME
        </p>

        <h2
          v-reveal="120"
          class="text-4xl font-extrabold text-white sm:text-5xl"
        >
          About Me<span class="text-[#46EF77]">.</span>
        </h2>

        <div
          v-reveal="200"
          class="mt-5 h-1 w-20 rounded-full bg-[#46EF77]"
        ></div>
      </div>

      <!-- About introduction -->
      <div class="grid grid-cols-1 items-start gap-12 lg:grid-cols-2">

        <!-- Introduction -->
        <div>
          <h3
            v-reveal="100"
            class="mb-6 text-3xl font-bold leading-tight text-white sm:text-4xl"
          >
            Building Solutions.
            <span class="text-[#46EF77]">Thinking Ahead.</span>
          </h3>

          <p
            v-reveal="220"
            class="text-base leading-8 text-[#BDBDBD]"
          >
            I'm a Software Engineer and Web Developer passionate about
            building practical, user-friendly digital solutions. I also
            have a strong interest in cybersecurity and enjoy playing
            chess, which continually challenges my analytical thinking,
            strategic planning and problem-solving abilities.
          </p>
        </div>

        <!-- Three personal highlights -->
        <div class="space-y-7">

          <div
            v-reveal="150"
            class="border-l-2 border-[#46EF77] pl-5"
          >
            <h4 class="mb-2 text-lg font-bold text-white">
              Software Development
            </h4>

            <p class="text-sm leading-7 text-[#BDBDBD]">
              Creating functional and responsive applications that
              address real-world problems.
            </p>
          </div>

          <div
            v-reveal="300"
            class="border-l-2 border-[#46EF77] pl-5"
          >
            <h4 class="mb-2 text-lg font-bold text-white">
              Cybersecurity Enthusiasm
            </h4>

            <p class="text-sm leading-7 text-[#BDBDBD]">
              Exploring digital security, vulnerabilities and ways
              to protect applications and information.
            </p>
          </div>

          <div
            v-reveal="450"
            class="border-l-2 border-[#46EF77] pl-5"
          >
            <h4 class="mb-2 text-lg font-bold text-white">
              Chess & Strategic Thinking
            </h4>

            <p class="text-sm leading-7 text-[#BDBDBD]">
              Developing analytical thinking, patience and
              problem-solving through strategic gameplay.
            </p>
          </div>

        </div>
      </div>

    </div>
  </section>
</template>
