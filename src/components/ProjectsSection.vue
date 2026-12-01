
<script setup>
import ujimaImage from '../assets/images/ujima-sacco.png'
import edulearnImage from '../assets/images/edulearn.png'
import libraryImage from '../assets/images/library-management.png'
import studentImage from '../assets/images/student-registration.png'

const projects = [
  {
    number: 'PROJECT 01',
    title: 'Ujima SACCO',
    description:
      'A web-based platform designed to help savings groups manage their finances. Members can track contributions, monitor group funds, manage loans and maintain records of financial transactions.',
    technologies: ['React', 'Node.js', 'PostgreSQL'],
    image: ujimaImage,
    liveUrl: 'https://ujima-sacco-two.vercel.app/',
    codeUrl: 'https://github.com/njambiEvelyne/Ujima-Sacco',
  },
  {
    number: 'PROJECT 02',
    title: 'EDULEARN - E-learning System',
    description:
      'An e-learning platform developed using Python and Django, with Django REST Framework for API development and SQL for database management.',
    technologies: ['Python', 'Django', 'Django REST Framework', 'SQL'],
    image: edulearnImage,
    codeUrl: 'https://github.com/njambiEvelyne/elearning-platform',
  },
  {
    number: 'PROJECT 03',
    title: 'Library Management System',
    description:
      'A backend application for managing library users, books and genres, with a structured relational database and organised data management.',
    technologies: ['NestJS', 'TypeScript', 'Prisma ORM', 'PostgreSQL', 'Neon'],
    image: libraryImage,
    codeUrl: 'https://github.com/njambiEvelyne/library-management-system',
  },
  {
    number: 'PROJECT 04',
    title: 'Student Registration System',
    description:
      'An Android-based student registration application that collects student details, including full name, email, gender, study programme and study mode.',
    technologies: ['Java', 'PHP', 'MySQL'],
    image: studentImage,
    codeUrl: 'https://github.com/njambiEvelyne/StudentRegistration',
  },
]
</script>

<template>
  <section id="projects" class="scroll-mt-20 bg-black px-6 py-24">
    <div class="mx-auto max-w-6xl">

      <!-- Section heading -->
      <div class="mb-12">
        <p
          v-reveal="0"
          class="mb-3 text-sm font-bold tracking-[0.3em] text-[#46EF77]"
        >
          MY WORK
        </p>

        <h2
          v-reveal="120"
          class="text-4xl font-extrabold text-white sm:text-5xl"
        >
          Featured Projects<span class="text-[#46EF77]">.</span>
        </h2>

        <div
          v-reveal="200"
          class="mt-5 h-1 w-20 rounded-full bg-[#46EF77]"
        ></div>

        <p
          v-reveal="280"
          class="mt-6 max-w-2xl text-base leading-8 text-[#BDBDBD]"
        >
          A selection of projects demonstrating my experience in software
          development and building practical digital solutions.
        </p>
      </div>

      <!-- Project cards -->
      <div class="grid grid-cols-1 gap-8 md:grid-cols-2">

        <article
          v-for="(project, index) in projects"
          :key="project.number"
          v-reveal="index * 180"
          class="card overflow-hidden rounded-xl border border-[#222222] bg-[#101010]"
        >

          <!-- Project image -->
          <div class="group aspect-video overflow-hidden">
            <img
              :src="project.image"
              :alt="project.title + ' project preview'"
              class="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
            />
          </div>

          <!-- Project information -->
          <div class="p-7">

            <p class="mb-3 text-sm font-semibold tracking-widest text-[#46EF77]">
              {{ project.number }}
            </p>

            <h3 class="mb-4 text-2xl font-bold text-white">
              {{ project.title }}
            </h3>

            <p class="mb-6 leading-7 text-[#BDBDBD]">
              {{ project.description }}
            </p>

            <!-- Technologies -->
            <div class="mb-7 flex flex-wrap gap-2">
              <span
                v-for="technology in project.technologies"
                :key="technology"
                class="rounded-full border border-[#333333] px-3 py-1 text-sm text-[#46EF77] transition-colors duration-300 hover:border-[#46EF77] hover:bg-[#46EF77] hover:text-black"
              >
                {{ technology }}
              </span>
            </div>

            <!-- Project links -->
            <div class="flex flex-wrap gap-4">

              <a
                v-if="project.liveUrl"
                :href="project.liveUrl"
                target="_blank"
                rel="noopener noreferrer"
                class="rounded-full bg-[#46EF77] px-5 py-2 font-semibold text-black transition hover:-translate-y-1 hover:bg-white"
              >
                Live Demo →
              </a>

              <a
                v-if="project.codeUrl"
                :href="project.codeUrl"
                target="_blank"
                rel="noopener noreferrer"
                class="rounded-full border border-[#46EF77] px-5 py-2 font-semibold text-[#46EF77] transition hover:-translate-y-1 hover:bg-[#46EF77] hover:text-black"
              >
                View Code →
              </a>

            </div>

          </div>
        </article>

      </div>
    </div>
  </section>
</template>
