<script setup>
import { ref } from 'vue'

defineProps({
  titleId: { type: String, required: true },
  title: { type: String, required: true },
  closeLabel: { type: String, required: true },
})

const dialog = ref(null)

function closeOnBackdrop(event) {
  const { left, right, top, bottom } = dialog.value.getBoundingClientRect()
  const { clientX, clientY } = event
  if (clientX < left || clientX > right || clientY < top || clientY > bottom) {
    dialog.value.close()
  }
}

defineExpose({
  open: () => dialog.value.showModal(),
  close: () => dialog.value.close(),
})
</script>

<template>
  <dialog ref="dialog" class="dialog" :aria-labelledby="titleId" @click.self="closeOnBackdrop">
    <div class="dialog-top">
      <h2 :id="titleId">{{ title }}</h2>
      <button class="icon-button" type="button" :aria-label="closeLabel" @click="dialog.close()">
        <span class="icon" aria-hidden="true">close</span>
      </button>
    </div>
    <slot />
  </dialog>
</template>
