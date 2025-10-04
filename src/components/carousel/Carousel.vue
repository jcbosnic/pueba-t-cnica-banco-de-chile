<script setup>
import { ref, computed, onMounted, onUnmounted, watch } from 'vue'
import slidesFile from '@/components/data/slides.js'

const props = defineProps({
  slides: { type: Array, default: () => [] },
  interval: { type: Number, default: 6000 },
  autoplay: { type: Boolean, default: true },
  loop: { type: Boolean, default: true },
  ariaLabel: { type: String, default: 'Promociones destacadas' },
})

const baseSlides = computed(() => (props.slides?.length ? props.slides : slidesFile))
const slidesSafe = computed(() => {
  const arr = [...baseSlides.value]
  while (arr.length < 3 && baseSlides.value.length) arr.push(...baseSlides.value.slice(0, 3 - arr.length))
  return arr
})

const index = ref(0)
const isPlaying = ref(props.autoplay)
let timer = null

const current = computed(() => slidesSafe.value[index.value] ?? {})

const width = ref(0)
const isTablet = computed(() => width.value >= 768 && width.value < 1024)
function handleResize() { width.value = window.innerWidth || 0 }

onMounted(() => {
  handleResize()
  window.addEventListener('resize', handleResize, { passive: true })
  start()
})
onUnmounted(() => {
  window.removeEventListener('resize', handleResize)
  stop()
})

const currentImage = computed(() => {
  const s = current.value || {}
  return (isTablet.value && s.imageTablet) || s.image || s.images?.[0] || ''
})

function goTo(i) {
  const t = slidesSafe.value.length
  index.value = props.loop ? (i + t) % t : Math.min(Math.max(i, 0), t - 1)
}
function next() { goTo(index.value + 1) }
function prev() { goTo(index.value - 1) }

function start() { stop(); if (isPlaying.value) timer = setInterval(next, props.interval) }
function stop() { if (timer) { clearInterval(timer); timer = null } }
function togglePlay() { isPlaying.value = !isPlaying.value; isPlaying.value ? start() : stop() }
watch(() => [props.interval, props.autoplay], () => { isPlaying.value = props.autoplay; start() })
watch(index, () => { if (isPlaying.value) start() })

function onKeydown(e) {
  if (e.key === 'ArrowRight') { e.preventDefault(); next() }
  else if (e.key === 'ArrowLeft') { e.preventDefault(); prev() }
  else if (e.key === ' ' || e.key === 'Spacebar') { e.preventDefault(); togglePlay() }
}

let startX = 0, deltaX = 0
function onPointerDown(e){ startX = e.clientX ?? e.touches?.[0]?.clientX ?? 0; deltaX = 0 }
function onPointerMove(e){ const x = e.clientX ?? e.touches?.[0]?.clientX ?? 0; deltaX = x - startX }
function onPointerUp(){ if (Math.abs(deltaX) > 60) { deltaX < 0 ? next() : prev() } startX = 0; deltaX = 0 }
</script>

<template>
  <section
    class="relative w-full carousel-fixed overflow-hidden"
    role="region"
    :aria-roledescription="'carousel'"
    :aria-label="ariaLabel"
    tabindex="0"
    @keydown="onKeydown"
    @mouseenter="stop"
    @mouseleave="start"
    @pointerdown="onPointerDown"
    @pointermove="onPointerMove"
    @pointerup="onPointerUp"
    @touchstart.passive="onPointerDown"
    @touchmove.passive="onPointerMove"
    @touchend.passive="onPointerUp"
  >

    <div class="h-full grid grid-cols-1 md:grid-cols-2 items-center gap-6">
      <Transition name="slide-image" mode="out-in" appear>
        <div :key="currentImage" class="order-1 md:order-2 px-4 md:pr-6">
          <div class="relative h-full md:h-auto">
            <img
              v-if="currentImage"
              :src="currentImage"
              :alt="current.title || `slide-${index}`"
              loading="lazy"
              class="object-cover rounded-xl carousel-img w-auto md:w-[100%] lg:w-full mx-auto"
            />
          </div>
        </div>
      </Transition>

      <div class="order-2 md:order-1 px-4 md:pl-6 py-6 flex flex-col">
        <Transition name="slide-text" mode="out-in" appear>
          <div class="px-15 xl:px-15 md:px-0" :key="current?.id || index">
            <div
              v-if="current.text"
              class="carousel-text text-white/90 mt-2 mb-4
                     text-[28px] md:text-[32px] xl:text-[40px]
                     md:text-center xl:text-left
                     md:leading-8 xl:leading-12 mx-auto"
              v-html="current.text"
            />
            <div
              class="flex gap-3
                     flex-col lg:flex-row
                     items-center lg:items-center
                     justify-center lg:justify-start
                     w-full"
            >
              <a
                v-if="current?.ctas?.primary"
                :href="current.ctas.primary.href || '#'"
                class="btn btn-primary w-[300px] h-[55px] lg:w-auto"
              >
                {{ current.ctas.primary.label }}
              </a>
              <a
                v-if="current?.ctas?.secondary"
                :href="current.ctas.secondary.href || '#'"
                class="btn btn-secondary w-[300px] h-[55px] lg:w-auto"
              >
                {{ current.ctas.secondary.label }}
              </a>
            </div>
          </div>
        </Transition>

        <div class="mt-20 flex items-center gap-3 text-white m-auto">
          <button
            class="h-10 w-10 rounded-full bg-[#0E1A78]/90 flex items-center justify-center hover:bg-[#0E1A78]"
            @click="prev" aria-label="Anterior"
          >
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
              <path d="M14.5 18l-6-6 6-6" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
            </svg>
          </button>

          <button
            class="h-10 w-10 rounded-full bg-[#0E1A78]/90 flex items-center justify-center hover:bg-[#0E1A78]"
            @click="next" aria-label="Siguiente"
          >
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
              <path d="M9.5 6l6 6-6 6" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
            </svg>
          </button>

          <button
            class="ml-1 px-2 h-10 rounded bg-transparent hover:bg-white/10"
            @click="togglePlay"
            :aria-label="isPlaying ? 'Pausar autoavance' : 'Reanudar autoavance'"
            :title="isPlaying ? 'Pausar' : 'Reanudar'"
          >
            <svg v-if="isPlaying" width="20" height="20" viewBox="0 0 24 24" fill="none">
              <path d="M8 6v12M16 6v12" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>
            </svg>
            <svg v-else width="20" height="20" viewBox="0 0 24 24" fill="none">
              <path d="M8 5l11 7-11 7V5z" fill="currentColor"/>
            </svg>
          </button>
        </div>
      </div>
    </div>
  </section>
</template>

<style src="./Carousel.css"></style>
