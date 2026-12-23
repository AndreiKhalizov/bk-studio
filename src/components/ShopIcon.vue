<script setup>
defineProps({ name: { type: String, required: true }, size: { type: Number, default: 21 } })
const paths = {
  cart: 'M2 3h2.5l2.4 12h12l2.4-8.5H5.4M9 20a1 1 0 1 1-2 0 1 1 0 0 1 2 0M19 20a1 1 0 1 1-2 0 1 1 0 0 1 2 0',
  left: 'm15 5-7 7 7 7', right: 'm9 5 7 7-7 7',
  arrow: 'M4 12h16m-7-7 7 7-7 7', diagonal: 'M5 19 19 5M6 5h13v13',
  trash: 'M3 6h18M9 6V3h6v3m-10 0 1 15h12l1-15M10 10v7m4-7v7',
  plus: 'M5 12h14M12 5v14', minus: 'M5 12h14',
  expand: 'M14 4h6v6m0-6-6 6M4 14v6h6m-6 0 6-6',
  download: 'M12 3v12m-5-5 5 5 5-5M4 16v5h16v-5',
  check: 'm4 12 5 5L20 6',
}
</script>
<template>
  <svg :width="size" :height="size" viewBox="0 0 24 24" fill="none" stroke="currentColor"
       stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
    <path :d="paths[name]" />
  </svg>
</template>
