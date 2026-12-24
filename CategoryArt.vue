<script setup>
defineProps({ section: { type: Object, required: true }, compact: Boolean })
</script>

<template>
  <span class="art" :class="{ compact }" aria-hidden="true">
    <span class="symbol" :style="{ '--icon': 'url(' + JSON.stringify(section.image) + ')' }"></span>
  </span>
</template>

<style scoped>
.art {
  display: grid; place-items: center; overflow: hidden;
  color: #000; background-color: #fff;
}
.symbol {
  display: block; width: clamp(52px, 5vw, 66px); aspect-ratio: 1;
  background: currentColor; mask: var(--icon) center / contain no-repeat;
  transition: transform .24s ease;
}
.compact { width: 100%; height: 100%; min-height: inherit; }
.compact .symbol { width: min(64px, 75%); }
a:hover .symbol { transform: scale(1.09); }
@media (max-width: 720px) {
  .symbol { width: 44px; }
  .compact .symbol { width: 40px; }
}
@media (max-width: 500px) { .symbol { width: 36px; } }
</style>
