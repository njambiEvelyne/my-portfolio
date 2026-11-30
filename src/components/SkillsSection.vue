
<script setup>
const skillGroups = [
  {
    title: 'Frontend Development',
    description: 'Building modern and responsive user interfaces.',
    skills: [
      'HTML',
      'CSS',
      'JavaScript',
      'React',
      'Vue.js',
      'Tailwind CSS',
      'Bootstrap'
    ]
  },
  {
    title: 'Backend Development',
    description: 'Developing application logic and server-side functionality.',
    skills: [
      'Python',
      'Django',
      'Django REST Framework',
      'Java',
      'PHP',
      'Node.js'
      
    ]
  },
  {
    title: 'Databases',
    description: 'Working with data storage and database management.',
    skills: [
      'MySQL',
      'PostgreSQL',
      'SQL',
      'XAMPP',
      'phpMyAdmin'
    ]
  },
  {
    title: 'API Development & Testing',
    description: 'Working with APIs and checking application functionality.',
    skills: [
      'Postman',
      'Insomnia',
      'API Testing',
      'Manual Testing',
      'Functional Testing'
    ]
  },
  {
    title: 'Development Tools',
    description: 'Managing code, development environments and code quality.',
    skills: [
      'Antigravity IDE',
      'Git',
      'GitHub',
      'npm',
      'pip',
      'Prettier',
      'GitHub Copilot',
      'Cursor'
    ]
  },
  {
    title: 'Design & Prototyping',
    description: 'Creating designs, layouts and visual prototypes.',
    skills: [
      'Figma',
      'Canva',
      'Adobe'
    ]
  },
  {
    title: 'Deployment & Collaboration',
    description: 'Deploying applications and collaborating on projects.',
    skills: [
      'Netlify',
      'Vercel',
      'Heroku',
    ]
  }
]
</script>

<template>
  <section id="skills" class="scroll-mt-20 bg-black px-6 py-24">
    <div class="mx-auto max-w-6xl">

      <!-- Section heading -->
      <div class="mb-14">
        <p class="mb-3 text-sm font-bold tracking-[0.3em] text-[#46EF77]">
          MY TECHNICAL EXPERTISE
        </p>

        <h2 class="text-4xl font-extrabold text-white sm:text-5xl">
          Skills & Tools<span class="text-[#46EF77]">.</span>
        </h2>

        <div class="mt-5 h-1 w-20 rounded-full bg-[#46EF77]"></div>

        <p class="mt-6 max-w-2xl text-base leading-8 text-[#BDBDBD]">
          Technologies, tools and platforms I use across software
          development, design, testing and deployment.
        </p>
      </div>

      <!-- Skills categories -->
      <div class="grid grid-cols-1 gap-6 md:grid-cols-2 xl:grid-cols-3">

        <div
          v-for="group in skillGroups"
          :key="group.title"
          class="rounded-xl border border-[#222222] bg-[#101010] p-7 transition-all duration-300 hover:-translate-y-1 hover:border-[#46EF77] hover:bg-[#46EF77]/5"
        >
          <h3 class="mb-3 text-xl font-bold text-white">
            {{ group.title }}
          </h3>

          <p class="mb-6 text-sm leading-7 text-[#BDBDBD]">
            {{ group.description }}
          </p>

          <div class="flex flex-wrap gap-2">
            <span
              v-for="skill in group.skills"
              :key="skill"
              class="rounded-md border border-[#333333] bg-black px-3 py-2 text-xs font-medium text-[#46EF77] transition-colors duration-300 hover:border-[#46EF77] hover:bg-[#46EF77] hover:text-black"
            >
              {{ skill }}
            </span>
          </div>
        </div>

      </div>

      <!-- Closing statement -->
      <div class="mt-16 border-t border-[#222222] pt-8 text-center">
        <p class="text-sm font-medium tracking-wide text-[#BDBDBD]">
          Building with technology.
          <span class="text-[#46EF77]">Learning continuously.</span>
          Creating with purpose.
        </p>
      </div>

    </div>
  </section>
</template>
