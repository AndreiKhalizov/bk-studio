<script setup>
import { onUnmounted, ref } from 'vue'
import AppDialog from './AppDialog.vue'

const dialog = ref(null)
const equipment = ref('')
const contacts = [
  { icon: 'phone', label: 'телефон', value: '8 (800) 100-23-69', success: 'Телефон скопирован' },
  { icon: 'mail', label: 'почту', value: 'info@bk-s.pro', success: 'Адрес почты скопирован' },
]
const status = ref('')
let resetTimer

function resetStatus() {
  clearTimeout(resetTimer)
  status.value = ''
}

onUnmounted(resetStatus)

async function copyContact(contact, event) {
  resetStatus()
  const text = event.currentTarget.querySelector('.contact-value')
  try {
    if (navigator.clipboard?.writeText) {
      await navigator.clipboard.writeText(contact.value)
    } else {
      // On HTTP the Clipboard API may be unavailable.
      const selection = window.getSelection()
      selection.selectAllChildren(text)
      if (!document.execCommand('copy')) throw new Error('Copy unavailable')
      selection.removeAllRanges()
    }
    status.value = contact.success
    resetTimer = setTimeout(resetStatus, 2500)
  } catch {
    window.getSelection()?.selectAllChildren(text)
    status.value = 'Не удалось скопировать автоматически. Скопируйте выделенный текст вручную.'
  }
}

function open(title = '') {
  resetStatus()
  equipment.value = title
  dialog.value.open()
}

defineExpose({ open })
</script>

<template>
  <AppDialog ref="dialog" id="contact-dialog" title-id="contact-title" title="Заказать консультацию по оборудованию" close-label="Закрыть окно">
    <p v-if="equipment">{{ equipment }}</p>
    <p v-else>Расскажите отделу продаж, для кого нужно оборудование и чему оно должно обучать. Специалисты ответят на вопросы и помогут подобрать решение.</p>
    <div class="contact-options">
      <button v-for="contact in contacts" :key="contact.icon" type="button"
        :aria-label="`Скопировать ${contact.label} ${contact.value}`" @click="copyContact(contact, $event)">
        <span class="icon" aria-hidden="true">{{ contact.icon }}</span>
        <span class="contact-value">{{ contact.value }}</span>
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true">
          <rect x="8" y="8" width="13" height="13" rx="2" />
          <path d="M5 16H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2v1" />
        </svg>
      </button>
    </div>
    <p class="contact-status" role="status">{{ status || 'Нажмите, чтобы скопировать.' }}</p>
  </AppDialog>
</template>
