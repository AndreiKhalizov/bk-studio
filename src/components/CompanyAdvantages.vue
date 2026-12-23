<script setup>
import mincifry from '../assets/registries/mincifry.png'
import gisp from '../assets/registries/gisp.png'

const advantages = [
  'Отечественный производитель',
  'Поставка в любую точку РФ',
  'Научный подход к разработкам',
  'Полный производственный процесс',
  'Все по ФГОСУ',
]
</script>

<template>
  <section class="shell section advantages" aria-labelledby="advantages-title">
    <h2 id="advantages-title">Наши преимущества</h2>
    <ol class="advantages-list" role="list">
      <li v-for="(text, index) in advantages" :key="text">
        <span class="advantage-number" aria-hidden="true">{{ index + 1 }}</span>
        <strong>{{ text }}</strong>
      </li>
    </ol>

    <div class="registries">
      <article class="registry-card">
        <div class="registry-logo">
          <img :src="mincifry" width="302" height="70" alt="Минцифры России" loading="lazy">
        </div>
        <p>Программное обеспечение входит в единый реестр отечественного ПО Минцифры РФ</p>
      </article>
      <article class="registry-card">
        <div class="registry-logo">
          <img :src="gisp" width="134" height="112" alt="Государственная информационная система промышленности" loading="lazy">
        </div>
        <p>Продукция компании внесена в реестр Министерства промышленности и торговли РФ</p>
      </article>
    </div>
  </section>
</template>

<style scoped>
.advantages-list {
  display: grid;
  grid-template-columns: 1.08fr 1fr 1fr 1.23fr .81fr;
  margin-top: 24px;
  padding: 14px 0;
  border: 1px solid #e1e9f7;
  border-radius: var(--radius);
  background: var(--white);
  list-style: none;
}
.advantages-list li {
  display: flex;
  align-items: center;
  gap: clamp(8px, .82vw, 13px);
  min-height: 88px;
  padding: 8px clamp(10px, 1.08vw, 16px);
}
.advantages-list li + li { border-left: 1px solid #e1e9f7; }
.advantage-number { color: #2863b0; font-size: clamp(2.4rem, 3.45vw, 3.25rem); line-height: 1; }
.advantages-list strong { font-size: clamp(.8rem, 1.08vw, .9rem); line-height: 1.4; letter-spacing: -.015em; overflow-wrap: anywhere; }
.registries { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 16px; margin-top: 18px; }
.registry-card {
  display: grid;
  grid-template-rows: 94px 1fr;
  justify-items: center;
  align-items: center;
  gap: 17px;
  padding: 20px clamp(16px, 3vw, 38px) 25px;
  border: 1px solid #e1e9f7;
  border-radius: var(--radius);
  background: var(--white);
  text-align: center;
}
.registry-logo { display: grid; place-items: center; width: min(250px, 100%); height: 100%; }
.registry-logo img { width: auto; height: auto; max-width: 100%; max-height: 90px; object-fit: contain; }
.registry-card p { max-width: 500px; font-size: .95rem; line-height: 1.45; text-wrap: balance; }

@media (max-width: 1100px) {
  .advantages-list li { flex-direction: column; align-items: flex-start; }
}
@media (max-width: 820px) {
  .advantages-list { grid-template-columns: 1fr; margin-top: 16px; padding: 0 14px; }
  .advantages-list li { flex-direction: row; align-items: center; justify-content: flex-start; gap: 15px; min-height: 54px; padding: 8px 0; }
  .advantages-list li + li { border-left: 0; border-top: 1px solid #e1e9f7; }
  .advantage-number { flex: 0 0 27px; font-size: 1.8rem; text-align: center; }
}
@media (max-width: 580px) {
  .registries { grid-template-columns: 1fr; gap: 10px; margin-top: 12px; }
  .registry-card { gap: 11px; padding-block: 14px 18px; }
  .registry-card p { font-size: .9rem; }
}
</style>
