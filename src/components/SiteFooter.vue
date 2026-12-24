<script setup>
import SiteBrand from './SiteBrand.vue'
import vk from '../assets/vk.svg'
import max from '../assets/max.svg'
</script>

<template>
  <footer class="footer" id="contacts">
    <div class="shell">
      <div class="footer-main">
        <div>
          <SiteBrand monochrome static-logo />
          <p>Нижний Новгород, Россия</p>
          <div class="socials">
            <a href="https://vk.com/bk_studiya" target="_blank" rel="noopener noreferrer" aria-label="БК-студия во ВКонтакте">
              <img :src="vk" alt="" width="34" height="34">
            </a>
            <a href="https://max.ru/" target="_blank" rel="noopener noreferrer" aria-label="MAX">
              <img :src="max" alt="" width="32" height="32">
            </a>
          </div>
        </div>
        <div class="footer-nav">
          <span>Каталог оборудования</span>
          <span>Индивидуальный проект</span>
          <span>О компании</span>
        </div>
        <div class="footer-contacts">
          <span>Отдел продаж</span>
          <strong>8 (800) 100-23-69</strong>
          <div>info@bk-s.pro</div>
        </div>
        <div class="footer-contacts">
          <span>Служба поддержки</span>
          <strong>8 (831) 274-63-69</strong>
        </div>
      </div>
      <div class="footer-bottom">© БК-студия</div>
    </div>
  </footer>
</template>

<style scoped>
.socials { display: flex; gap: 4px; margin: 10px 0 0 -5px; }
.socials a { display: grid; place-items: center; width: 44px; height: 44px; border-radius: 10px; }
.socials img { filter: brightness(0) invert(1); transition: transform .18s ease; }
.socials a:hover, .socials a:focus-visible { background: #ffffff1a; }
.socials a:hover img { transform: translateY(-2px); }
</style>
