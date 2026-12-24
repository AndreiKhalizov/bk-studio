<script setup>
import teamPhoto from '../assets/about.jpg'

const facts = [
  { value: 'С 2000', label: 'года на рынке' },
  { value: '63', label: 'учебных кабинета' },
  { value: '2 000+', label: 'реализованных проектов' },
  { value: '4 000+', label: 'единиц оборудования' },
]
</script>

<template>
  <article class="shell company">
    <nav class="crumbs" aria-label="Хлебные крошки">
      <a href="#top">Главная</a>
      <span aria-hidden="true">/</span>
      <span aria-current="page">О компании</span>
    </nav>
    <h1>О компании</h1>

    <section class="story" aria-labelledby="story-title">
      <div class="story-copy">
        <h2 id="story-title">От тренажёра до учебного класса</h2>
        <p>«БК-студия» проектирует и производит учебное оборудование в Нижнем Новгороде. На наших тренажёрах, макетах и стендах занимаются студенты по всей России — от Калининграда до Южно-Сахалинска.</p>
        <p>Мы сотрудничаем с колледжами, вузами и предприятиями. По их заказам разрабатываем оборудование для конкретных учебных программ и оснащаем кабинеты для практических занятий.</p>
        <p>Среди наших заказчиков — РЖД, детские железные дороги, «Лукойл», ЕВРАЗ, Минпросвещения, Минобрнауки и Минобороны России.</p>
      </div>
      <img :src="teamPhoto" width="870" height="530" alt="Команда БК-студии на рабочих встречах и выступлениях">
    </section>

    <section class="numbers" aria-labelledby="numbers-title">
      <h2 id="numbers-title">БК-студия в цифрах</h2>
      <ul role="list">
        <li v-for="fact in facts" :key="fact.label">
          <strong>{{ fact.value }}</strong>
          <span>{{ fact.label }}</span>
        </li>
      </ul>
    </section>
  </article>
</template>

<style scoped>
.company { padding-block: 26px 68px; }
.crumbs { display: flex; gap: 10px; font-size: .84rem; color: var(--muted); }
.crumbs a:hover { color: var(--blue-dark); text-decoration: underline; }
h1 { margin: 23px 0 26px; font-size: clamp(1.9rem, 3.05vw, 2.62rem); line-height: 1.15; letter-spacing: -.02em; }
.story, .numbers ul {
  display: grid;
  align-items: center;
  background: white;
  border: 1px solid var(--border);
  border-radius: var(--radius);
  overflow: hidden;
}
.story { grid-template-columns: 1.08fr 1fr; }
.story-copy { padding: clamp(24px, 3vw, 44px) 0 clamp(24px, 3vw, 44px) clamp(24px, 3vw, 44px); }
h2 { font-size: clamp(1.35rem, 2.1vw, 1.9rem); }
.story-copy p { margin-top: 15px; color: var(--muted); line-height: 1.65; }
.story img { width: 100%; height: auto; }
.numbers { margin-top: clamp(34px, 4vw, 56px); }
.numbers ul { grid-template-columns: repeat(4, minmax(0, 1fr)); margin-top: 21px; padding-block: 26px; list-style: none; }
.numbers li { display: grid; gap: 9px; text-align: center; padding: 6px 12px; align-self: stretch; grid-template-rows: auto 1fr; }
.numbers li + li { border-left: 1px solid var(--border); }
.numbers strong { color: var(--blue); font: 700 clamp(1.85rem, 3.1vw, 2.85rem)/1.12 var(--font-display); letter-spacing: -.035em; }
.numbers span { font-size: .94rem; font-weight: 600; text-wrap: balance; }
@media (max-width: 1000px) {
  .story { grid-template-columns: 1fr; }
  .story-copy { padding: 28px 28px 0; }
  .story img { width: min(590px, 100%); margin: 10px auto 0; }
}
@media (max-width: 850px) {
  .numbers ul { grid-template-columns: repeat(2, minmax(0, 1fr)); padding: 0; }
  .numbers li { padding: 22px 10px; }
  .numbers li:nth-child(odd) { border-left: none; }
  .numbers li:nth-child(n+3) { border-top: 1px solid var(--border); }
}
@media (max-width: 600px) {
  .company { padding-block: 17px 45px; }
  h1 { margin: 18px 0; font-size: 1.8rem; }
  .story-copy { display: contents; }
  .story { padding: 20px; gap: 14px; }
  .story img { grid-row: 2; margin: 0; }
  .story-copy p { margin: 0; font-size: .93rem; }
  .numbers strong { font-size: clamp(1.3rem, 6.3vw, 1.85rem); }
  .numbers span { font-size: .81rem; line-height: 1.4; }
}
@media (max-width: 340px) {
  .numbers ul { grid-template-columns: 1fr; }
  .numbers li + li { border-left: none; border-top: 1px solid var(--border); }
}
</style>
