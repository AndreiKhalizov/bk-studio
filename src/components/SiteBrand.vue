<script setup>
import sign from '../assets/brand.svg'
import mono from '../assets/brand-mono.svg'

defineProps({ monochrome: Boolean, staticLogo: Boolean })
</script>

<template>
  <component :is="staticLogo ? 'div' : 'a'" class="brand"
    :href="staticLogo ? null : '#top'" :aria-label="staticLogo ? null : 'БК-студия — на главную'">
    <img :src="monochrome ? mono : sign" alt="" width="56" height="56">
    <span>
      <strong>БК-студия</strong>
      <small>простые решения сложных задач</small>
    </span>
  </component>
</template>

<style scoped>
.brand { display: inline-flex; gap: 9px; align-items: center; flex-shrink: 0; color: #0c1932; }
.brand img { width: 54px; height: auto; }
.brand span { display: grid; gap: 3px; white-space: nowrap; }
.brand strong { font-size: 1.63rem; letter-spacing: -.015em; line-height: 1.15; }
.brand small { font-size: .62rem; letter-spacing: -.015em; line-height: 1.25; }
.footer .brand { color: white; }
@media (max-width: 720px) {
  .brand { gap: 6px; }
  .brand img { width: 43px; }
  .brand strong { font-size: 1.32rem; }
  .brand small { font-size: .53rem; }
  .footer .brand { align-items: flex-start; flex-direction: column; }
}
@media (max-width: 350px) {
  .brand img { width: 34px; }
  .brand strong { font-size: 1.1rem; }
  .brand small { font-size: .44rem; }
}
</style>
