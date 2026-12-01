
<script setup>
const skillGroups = [
  {
    title: 'Frontend Development',
    description: 'Building responsive and interactive user interfaces.',
    skills: [
      'HTML',
      'CSS',
      'JavaScript',
      'Vue.js',
      'React',
      'Tailwind CSS',
      'BootStrap',
      'React',
      'Typescript'
    ]
  },
  {
    title: 'Backend & Data',
    description: 'Developing server-side applications and working with databases.',
    skills: [
      'Python',
      'Django',
      'Django REST Framework',
      'Node.js',
      'PHP',
      'Java',
      'NestJS',
      'PostgreSQL',
      'MySQL',
      'MongoDB'
    ]
  },
  {
    title: 'Development Tools',
    description: 'Tools for version control, API development, design and deployment.',
    skills: [
      'Git',
      'GitHub',
      'Postman',
      'Figma',
      'Vercel',
      'Insomnia',
      'Heroku'
    ]
  }
]
</script>

<template>
  <section id="skills" class="scroll-mt-20 bg-black px-6 py-24">
    <div class="mx-auto max-w-6xl">

      <!-- Section heading -->
      <div class="mb-12">

        <p
          v-reveal="0"
          class="mb-3 text-sm font-bold tracking-[0.3em] text-[#46EF77]"
        >
          MY TECHNICAL EXPERTISE
        </p>

        <h2
          v-reveal="120"
          class="text-4xl font-extrabold text-white sm:text-5xl"
        >
          Skills & Tools<span class="text-[#46EF77]">.</span>
        </h2>

        <div
          v-reveal="200"
          class="mt-5 h-1 w-20 rounded-full bg-[#46EF77]"
        ></div>

        <p
          v-reveal="280"
          class="mt-6 max-w-2xl text-base leading-8 text-[#BDBDBD]"
        >
          Technologies and tools I use to build applications,
          manage data and develop practical digital solutions.
        </p>

      </div>

      <!-- Skills categories -->
      <div class="grid grid-cols-1 gap-6 md:grid-cols-2 xl:grid-cols-3">

        <div
          v-for="(group, index) in skillGroups"
          :key="group.title"
          v-reveal="index * 180"
          class="card rounded-xl border border-[#222222] bg-[#101010] p-7 hover:bg-[#46EF77]/5"
        >
          <h3 class="mb-3 text-xl font-bold text-white">
            {{ group.title }}
          </h3>

          <p class="mb-6 text-sm leading-7 text-[#BDBDBD]">
            {{ group.description }}
          </p>

          <div class="flex flex-wrap gap-2">
            <span
              v-for="(skill, skillIndex) in group.skills"
              :key="`${skill}-${skillIndex}`"
              class="rounded-md border border-[#333333] bg-black px-3 py-2 text-xs font-medium text-[#46EF77] transition-all duration-300 hover:border-[#46EF77] hover:bg-[#46EF77] hover:text-black"
            >
              {{ skill }}
            </span>
          </div>
        </div>

      </div>

    </div>
  </section>
</template>
