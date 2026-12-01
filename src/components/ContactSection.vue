
<script setup>
import { ref } from 'vue'

const name = ref('')
const email = ref('')
const message = ref('')
const successMessage = ref('')
const messageIsError = ref(false)
const isSubmitting = ref(false)

async function handleSubmit() {
  successMessage.value = ''
  messageIsError.value = false

  if (
    !name.value.trim() ||
    !email.value.trim() ||
    !message.value.trim()
  ) {
    successMessage.value = 'Please fill in all fields.'
    messageIsError.value = true
    return
  }

  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

  if (!emailPattern.test(email.value)) {
    successMessage.value = 'Please enter a valid email address.'
    messageIsError.value = true
    return
  }

  isSubmitting.value = true

  const formData = new FormData()
  formData.append('name', name.value)
  formData.append('email', email.value)
  formData.append('message', message.value)

  try {
    const response = await fetch(
      'https://formspree.io/f/xnpdkzoa',
      {
        method: 'POST',
        headers: {
          Accept: 'application/json',
        },
        body: formData,
      },
    )

    if (response.ok) {
      successMessage.value =
        'Thank you! Your message has been sent successfully.'
      messageIsError.value = false

      name.value = ''
      email.value = ''
      message.value = ''
    } else {
      const result = await response.json().catch(() => null)

      successMessage.value =
        result?.errors?.map((error) => error.message).join(' ') ||
        'Sorry, your message could not be sent. Please try again.'
      messageIsError.value = true
    }
  } catch {
    successMessage.value =
      'A connection error occurred. Please check your internet and try again.'
    messageIsError.value = true
  } finally {
    isSubmitting.value = false
  }
}
</script>

<template>
  <section id="contact" class="scroll-mt-20 bg-black px-6 py-24">
    <div class="mx-auto max-w-6xl">

      <!-- Section heading -->
      <div class="mb-12">
        <p
          v-reveal="0"
          class="mb-3 text-sm font-bold tracking-[0.3em] text-[#46EF77]"
        >
          GET IN TOUCH
        </p>

        <h2
          v-reveal="120"
          class="text-4xl font-extrabold text-white sm:text-5xl"
        >
          Contact Me<span class="text-[#46EF77]">.</span>
        </h2>

        <div
          v-reveal="200"
          class="mt-5 h-1 w-20 rounded-full bg-[#46EF77]"
        ></div>

        <p
          v-reveal="280"
          class="mt-6 max-w-2xl text-base leading-8 text-[#BDBDBD]"
        >
          Open to opportunities, freelance work and collaborations.
          Feel free to get in touch.
        </p>
      </div>

      <!-- Contact content -->
      <div class="grid grid-cols-1 gap-12 md:grid-cols-2">

        <!-- Contact information -->
        <div>
          <h3
            v-reveal="100"
            class="mb-6 text-2xl font-bold text-white"
          >
            Let's Connect
          </h3>

          <p
            v-reveal="200"
            class="mb-8 max-w-md leading-7 text-[#BDBDBD]"
          >
            Have an opportunity or project to discuss?
            I'd be happy to hear from you.
          </p>

          <div class="space-y-7">

            <!-- Email -->
            <div v-reveal="250">
              <p class="mb-2 text-sm font-semibold text-[#46EF77]">
                Email
              </p>

              <a
                href="mailto:evelynenganga76@gmail.com"
                class="break-all text-white transition hover:text-[#46EF77]"
              >
                evelynenganga76@gmail.com
              </a>
            </div>

            <!-- GitHub -->
            <div v-reveal="350">
              <p class="mb-2 text-sm font-semibold text-[#46EF77]">
                GitHub
              </p>

              <a
                href="https://github.com/njambiEvelyne"
                target="_blank"
                rel="noopener noreferrer"
                class="text-white transition hover:text-[#46EF77]"
              >
                Visit my GitHub profile →
              </a>
            </div>

            <!-- LinkedIn -->
            <div v-reveal="450">
              <p class="mb-2 text-sm font-semibold text-[#46EF77]">
                LinkedIn
              </p>

              <a
                href="https://www.linkedin.com/in/evelyne-ng-ang-a-3a1ab4320/"
                target="_blank"
                rel="noopener noreferrer"
                class="text-white transition hover:text-[#46EF77]"
              >
                Visit my LinkedIn profile →
              </a>
            </div>

            <!-- Download CV -->
            <div v-reveal="550">
              <p class="mb-2 text-sm font-semibold text-[#46EF77]">
                My CV
              </p>

              <a
                href="/evelyne-nganga-cv.pdf"
                download="Evelyne_Nganga_CV.pdf"
                class="inline-block rounded-full bg-[#46EF77] px-6 py-3 font-bold text-black transition hover:bg-white"
              >
                Download CV ↓
              </a>
            </div>

          </div>
        </div>

        <!-- Contact form -->
        <form
          v-reveal="250"
          @submit.prevent="handleSubmit"
          class="rounded-2xl border border-[#222222] bg-[#101010] p-8"
        >

          <div class="mb-6">
            <label
              for="name"
              class="mb-2 block font-medium text-white"
            >
              Your Name
            </label>

            <input
              id="name"
              v-model="name"
              type="text"
              placeholder="Enter your name"
              required
              class="w-full rounded-lg border border-[#333333] bg-black px-4 py-3 text-white outline-none transition placeholder:text-[#777777] focus:border-[#46EF77]"
            />
          </div>

          <div class="mb-6">
            <label
              for="email"
              class="mb-2 block font-medium text-white"
            >
              Email Address
            </label>

            <input
              id="email"
              v-model="email"
              type="email"
              placeholder="Enter your email"
              required
              class="w-full rounded-lg border border-[#333333] bg-black px-4 py-3 text-white outline-none transition placeholder:text-[#777777] focus:border-[#46EF77]"
            />
          </div>

          <div class="mb-6">
            <label
              for="message"
              class="mb-2 block font-medium text-white"
            >
              Your Message
            </label>

            <textarea
              id="message"
              v-model="message"
              rows="5"
              placeholder="Write your message..."
              required
              class="w-full resize-none rounded-lg border border-[#333333] bg-black px-4 py-3 text-white outline-none transition placeholder:text-[#777777] focus:border-[#46EF77]"
            ></textarea>
          </div>

          <!-- Submission feedback -->
          <p
            v-if="successMessage"
            class="mb-5 text-sm"
            :class="messageIsError ? 'text-red-400' : 'text-[#46EF77]'"
            role="status"
            aria-live="polite"
          >
            {{ successMessage }}
          </p>

          <button
            type="submit"
            :disabled="isSubmitting"
            class="w-full rounded-full bg-[#46EF77] px-6 py-3 font-bold text-black transition hover:bg-white disabled:cursor-not-allowed disabled:opacity-60"
          >
            {{ isSubmitting ? 'Sending...' : 'Send Message' }}
          </button>

        </form>

      </div>
    </div>
  </section>
</template>
