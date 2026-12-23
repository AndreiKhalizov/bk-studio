<script setup>
defineProps({ section: { type: Object, required: true }, compact: Boolean })
const colors = {
  agroklassy: 'green', medicina: 'green', 'selskoe-khozyajstvo': 'green',
  'neftegazovaya-otrasl': 'green', 'povarskoe-delo': 'green', school: 'green',
  'voennoe-delo': 'orange', 'gornoe-delo': 'orange', metallurgiya: 'orange', mchs: 'orange',
  'stroitelnye-materialy': 'orange', 'worldskills-russia': 'orange', dosaaf: 'orange',
}
</script>

<template>
  <span class="art" :class="[colors[section.slug], { compact }]" aria-hidden="true">
    <span class="symbol" :style="{ '--icon': 'url(' + JSON.stringify(section.image) + ')' }"></span>
  </span>
</template>

<style scoped>
.art {
  display: grid; place-items: center; overflow: hidden;
  color: #2257b8; background-color: #e2eeff;
}
.green { color: #15745c; background-color: #e2f5eb; }
.orange { color: #bd512a; background-color: #ffede3; }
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
