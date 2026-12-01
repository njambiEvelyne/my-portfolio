
<script setup>
import { onMounted, onBeforeUnmount } from 'vue'

let canvas
let context
let animationFrame
let particles = []
let width = 0
let height = 0
let pointer = { x: null, y: null }
let reducedMotion = false

const particleColor = '70, 239, 119'

function createParticles() {
  const count = Math.min(
    75,
    Math.floor((width * height) / 16000),
  )

  particles = Array.from({ length: count }, () => ({
    x: Math.random() * width,
    y: Math.random() * height,
    radius: Math.random() * 1.5 + 0.7,
    vx: (Math.random() - 0.5) * 0.22,
    vy: (Math.random() - 0.5) * 0.22,
  }))
}

function resizeCanvas() {
  width = window.innerWidth
  height = window.innerHeight

  const pixelRatio = Math.min(window.devicePixelRatio || 1, 2)

  canvas.width = width * pixelRatio
  canvas.height = height * pixelRatio

  canvas.style.width = `${width}px`
  canvas.style.height = `${height}px`

  context.setTransform(pixelRatio, 0, 0, pixelRatio, 0, 0)

  createParticles()
  drawFrame()
}

function drawFrame() {
  context.clearRect(0, 0, width, height)

  // Move and draw particles.
  particles.forEach((particle) => {
    particle.x += particle.vx
    particle.y += particle.vy

    // Keep particles inside the screen.
    if (particle.x < 0 || particle.x > width) {
      particle.vx *= -1
    }

    if (particle.y < 0 || particle.y > height) {
      particle.vy *= -1
    }

    // Subtle response to the user's pointer.
    if (pointer.x !== null && pointer.y !== null) {
      const dx = particle.x - pointer.x
      const dy = particle.y - pointer.y
      const distance = Math.sqrt(dx * dx + dy * dy)

      if (distance < 110 && distance > 0) {
        const force = (110 - distance) / 110
        particle.x += (dx / distance) * force * 0.35
        particle.y += (dy / distance) * force * 0.35
      }
    }

    context.beginPath()
    context.arc(
      particle.x,
      particle.y,
      particle.radius,
      0,
      Math.PI * 2,
    )

    context.fillStyle = `rgba(${particleColor}, 0.55)`
    context.fill()
  })

  // Connect nearby particles with fine green lines.
  for (let i = 0; i < particles.length; i++) {
    for (let j = i + 1; j < particles.length; j++) {
      const dx = particles[i].x - particles[j].x
      const dy = particles[i].y - particles[j].y
      const distance = Math.sqrt(dx * dx + dy * dy)

      if (distance < 125) {
        const opacity = (1 - distance / 125) * 0.16

        context.beginPath()
        context.moveTo(particles[i].x, particles[i].y)
        context.lineTo(particles[j].x, particles[j].y)

        context.strokeStyle = `rgba(${particleColor}, ${opacity})`
        context.lineWidth = 0.7
        context.stroke()
      }
    }
  }
}

function animate() {
  drawFrame()
  animationFrame = requestAnimationFrame(animate)
}

function handlePointerMove(event) {
  pointer.x = event.clientX
  pointer.y = event.clientY
}

function handlePointerLeave() {
  pointer.x = null
  pointer.y = null
}

onMounted(() => {
  canvas = document.querySelector('#particle-background')
  context = canvas.getContext('2d')

  reducedMotion = window.matchMedia(
    '(prefers-reduced-motion: reduce)',
  ).matches

  resizeCanvas()

  window.addEventListener('resize', resizeCanvas)
  window.addEventListener('pointermove', handlePointerMove)
  window.addEventListener('pointerleave', handlePointerLeave)

  if (!reducedMotion) {
    animate()
  }
})

onBeforeUnmount(() => {
  cancelAnimationFrame(animationFrame)

  window.removeEventListener('resize', resizeCanvas)
  window.removeEventListener('pointermove', handlePointerMove)
  window.removeEventListener('pointerleave', handlePointerLeave)
})
</script>

<template>
  <canvas
    id="particle-background"
    aria-hidden="true"
    class="pointer-events-none fixed inset-0 z-0"
  ></canvas>
</template>
