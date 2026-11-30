
<script setup>
const projects = [
  {
    number: 'PROJECT 01',
    title: 'Ujima SACCO',
    description:
      'A web-based platform designed to help savings groups manage their finances. Members can track contributions, monitor group funds, manage loans and maintain records of financial transactions.',
    technologies: ['React', 'Node.js', 'PostgreSQL']
  },
  {
    number: 'PROJECT 02',
    title: 'E-learning System',
    description:
      'An e-learning platform developed using Python and Django, with Django REST Framework for API development and SQL for database management.',
    technologies: ['Python', 'Django', 'Django REST Framework', 'SQL']
  },
  {
    number: 'PROJECT 03',
    title: 'Library Management System',
    description:
      'A web application developed to support library management activities and organize library-related information.',
    technologies: ['HTML', 'CSS', 'JavaScript', 'React']
  },
  {
    number: 'PROJECT 04',
    title: 'Student Registration System',
    description:
      'An Android-based application that allows student details to be registered, stored in a MySQL database and displayed as registered records.',
    technologies: ['Java', 'PHP', 'MySQL']
  }
]
</script>

<template>
  <section id="projects" class="scroll-mt-20 bg-black px-6 py-24">
    <div class="mx-auto max-w-6xl">

      <!-- Section heading -->
      <div class="mb-12">
        <p class="mb-3 text-sm font-bold tracking-[0.3em] text-[#46EF77]">
          MY WORK
        </p>

        <h2 class="text-4xl font-extrabold text-white sm:text-5xl">
          Featured Projects<span class="text-[#46EF77]">.</span>
        </h2>

        <div class="mt-5 h-1 w-20 rounded-full bg-[#46EF77]"></div>

        <p class="mt-6 max-w-2xl text-base leading-8 text-[#BDBDBD]">
          A selection of projects demonstrating my experience in
          software development and building practical digital solutions.
        </p>
      </div>

      <!-- Projects grid -->
      <div class="grid grid-cols-1 gap-6 md:grid-cols-2">

        <article
          v-for="project in projects"
          :key="project.number"
          class="rounded-xl border border-[#222222] bg-[#101010] p-7 transition-all duration-300 hover:-translate-y-1 hover:border-[#46EF77]"
        >
          <p class="mb-4 text-sm font-semibold tracking-widest text-[#46EF77]">
            {{ project.number }}
          </p>

          <h3 class="mb-4 text-2xl font-bold text-white">
            {{ project.title }}
          </h3>

          <p class="mb-6 text-sm leading-7 text-[#BDBDBD]">
            {{ project.description }}
          </p>

          <div class="flex flex-wrap gap-2">
            <span
              v-for="technology in project.technologies"
              :key="technology"
              class="rounded-full border border-[#333333] bg-black px-3 py-2 text-xs font-medium text-[#46EF77]"
            >
              {{ technology }}
            </span>
          </div>
        </article>

      </div>
    </div>
  </section>
</template>
