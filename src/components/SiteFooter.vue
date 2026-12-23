<script setup>
import SiteBrand from './SiteBrand.vue'
</script>

<template>
  <footer class="footer" id="contacts">
    <div class="shell">
      <div class="footer-main">
        <div>
          <SiteBrand monochrome />
          <p>Нижний Новгород, Россия</p>
        </div>
        <nav class="footer-nav" aria-label="Разделы сайта">
          <a href="#catalog">Каталог оборудования</a>
          <a href="#project">Индивидуальный проект</a>
          <a href="#company">О компании</a>
        </nav>
        <div class="footer-contacts">
          <span>Отдел продаж</span>
          <a href="tel:+78001002369">8 (800) 100-23-69</a>
          <a href="mailto:info@bk-s.pro">info@bk-s.pro</a>
        </div>
        <div class="footer-contacts">
          <span>Служба поддержки</span>
          <a href="tel:+78312746369">8 (831) 274-63-69</a>
        </div>
      </div>
      <div class="footer-bottom">© БК-студия</div>
    </div>
  </footer>
</template>
