<script setup>
import { onMounted, onUnmounted, ref, watch } from 'vue'
import ShopIcon from './ShopIcon.vue'
import classroom from '../assets/slider/classroom.webp'
import railway from '../assets/slider/railway.webp'
import construction from '../assets/slider/construction.webp'

const slides = [
  { image: classroom, title: 'Компьютерный класс', alt: 'Учебный класс с компьютерами и демонстрационным макетом' },
  { image: railway, title: 'Железнодорожный макет', alt: 'Учебный железнодорожный макет с поездами и краном' },
  { image: construction, title: 'Строительный тренажёр', alt: 'Жёлтый бульдозер на виртуальной стройплощадке' },
]

const motion = window.matchMedia('(prefers-reduced-motion: reduce)')
const activeIndex = ref(0)
const playing = ref(!motion.matches)
const hovered = ref(false)
const pageVisible = ref(!document.hidden)

function wrappedIndex(index) {
  return (index + slides.length) % slides.length
}

function selectSlide(index) {
  playing.value = false
  activeIndex.value = wrappedIndex(index)
}

function pauseOnFocus(event) {
  if (event.target.matches(':focus-visible') && !event.currentTarget.contains(event.relatedTarget)) {
    playing.value = false
  }
}

function updateVisibility() {
  pageVisible.value = !document.hidden
}

function updateMotion(event) {
  if (event.matches) playing.value = false
}

watch([playing, hovered, pageVisible, activeIndex], ([canPlay, isHovered, isVisible, index], _, onCleanup) => {
  if (!canPlay || isHovered || !isVisible) return
  const timer = window.setTimeout(() => {
    activeIndex.value = wrappedIndex(index + 1)
  }, 6000)
  onCleanup(() => window.clearTimeout(timer))
}, { immediate: true })

onMounted(() => {
  document.addEventListener('visibilitychange', updateVisibility)
  motion.addEventListener('change', updateMotion)
})

onUnmounted(() => {
  document.removeEventListener('visibilitychange', updateVisibility)
  motion.removeEventListener('change', updateMotion)
})
</script>

<template>
  <section
    class="hero"
    aria-labelledby="hero-title"
    @pointerenter="hovered = $event.pointerType === 'mouse'"
    @pointerleave="hovered = false"
    @focusin="pauseOnFocus"
  >
    <div class="hero-content">
      <h1 id="hero-title">Учебное оборудование<br class="hero-break"> для практики</h1>
      <p class="hero-description">Тренажёры, учебные стенды и лабораторные комплексы для школ, колледжей, вузов и предприятий.</p>
      <div class="hero-actions">
        <a class="button button-primary" href="#catalog">Смотреть каталог</a>
        <a class="button button-outline-light" href="#project">Заказать разработку</a>
      </div>
    </div>

    <div class="hero-media" id="hero-slides">
      <img
        v-for="(slide, index) in slides"
        v-show="activeIndex === index"
        :key="slide.image"
        :src="slide.image"
        :alt="slide.alt"
        :fetchpriority="index === 0 ? 'high' : 'low'"
        decoding="async"
      >
    </div>

    <div
      class="carousel-controls"
      role="group"
      aria-label="Управление слайдером"
      @keydown.left.prevent="selectSlide(activeIndex - 1)"
      @keydown.right.prevent="selectSlide(activeIndex + 1)"
    >
      <button class="carousel-arrow prev" type="button" aria-label="Предыдущий слайд" aria-controls="hero-slides" @click="selectSlide(activeIndex - 1)">
        <ShopIcon name="left" :size="23" />
      </button>
      <button
        v-for="(slide, index) in slides"
        :key="slide.title"
        type="button"
        class="carousel-dot"
        :aria-label="slide.title"
        :aria-current="activeIndex === index ? 'true' : null"
        aria-controls="hero-slides"
        @click="selectSlide(index)"
      ></button>
      <button class="carousel-arrow next" type="button" aria-label="Следующий слайд" aria-controls="hero-slides" @click="selectSlide(activeIndex + 1)">
        <ShopIcon name="right" :size="23" />
      </button>
    </div>
    <p class="sr-only" :aria-live="playing ? 'off' : 'polite'">
      Слайд {{ activeIndex + 1 }} из {{ slides.length }}. {{ slides[activeIndex].title }}
    </p>
  </section>
</template>

<style scoped>
.hero-media { position: absolute; inset: 0; z-index: -1; }
.hero-media img { width: 100%; height: 100%; object-fit: cover; }
.hero-media::after {
  content: "";
  position: absolute;
  inset: 0;
  pointer-events: none;
  background: linear-gradient(90deg, #10204a 0%, #10204af5 24%, #10204abf 44%, #10204a39 64%, transparent 82%);
}

.carousel-controls {
  position: absolute;
  z-index: 1;
  inset: 0;
  padding-bottom: 7px;
  display: flex;
  align-items: flex-end;
  justify-content: center;
  pointer-events: none;
}
.carousel-controls button {
  pointer-events: auto;
  display: grid;
  place-items: center;
  width: 26px;
  height: 40px;
  padding: 0;
  border: 0;
  border-radius: 50%;
  background: transparent;
  color: inherit;
}
.carousel-controls .carousel-arrow {
  position: absolute;
  top: 50%;
  transform: translateY(-50%);
  width: 43px;
  height: 43px;
  border: 1px solid #ffffff73;
  background: #10214d99;
  transition: background .2s ease;
}
.carousel-arrow.prev { left: 16px; }
.carousel-arrow.next { right: 16px; }
.carousel-controls .carousel-arrow:hover { background: var(--blue); }
@media (min-width: 721px) {
  .hero-content { padding-inline: 80px 30px; }
}
.carousel-controls button:focus-visible { outline: 2px solid #e8f0ff; outline-offset: -2px; }
.carousel-dot::before { content: ""; width: 10px; height: 10px; border-radius: 50%; background: white; box-shadow: 0 1px 5px #10204a90; }
.carousel-dot:hover::before { transform: scale(1.2); }
.carousel-dot[aria-current="true"]::before { background: var(--blue); transform: scale(1.25); }

@media (min-width: 721px) and (max-width: 950px) {
  .hero-media::after { background: linear-gradient(90deg, #10204a 0%, #10204ad9 48%, #10204a9c 63%, transparent 98%); }
}
@media (max-width: 720px) {
  .hero-media { position: relative; z-index: auto; min-height: 158px; aspect-ratio: 2.55; }
  .hero-media img { position: absolute; inset: 0; }
  .hero-media::after { display: none; }
  .carousel-controls { top: auto; width: 100%; aspect-ratio: 2.55; min-height: 158px; padding-bottom: 3px; }
  .carousel-controls .carousel-arrow { width: 38px; height: 38px; }
  .carousel-arrow.prev { left: 9px; }
  .carousel-arrow.next { right: 9px; }
  .carousel-controls button { width: 34px; height: 36px; }
}
</style>
