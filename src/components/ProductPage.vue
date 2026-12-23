<script setup>
import { ref } from 'vue'
import { quantities } from '../data/cart.js'
import { products } from '../data/equipment.js'
import AppDialog from './AppDialog.vue'
import ShopIcon from './ShopIcon.vue'
import CartAction from './CartAction.vue'

const props = defineProps({ item: { type: Object, required: true } })
defineEmits(['consult','open-cart'])
const viewer = ref(null)
const related = products.find(other => other.hasPage && other.slug === props.item.slug && other.id !== props.item.id)
</script>

<template>
  <div class="shell product-page">
    <nav class="crumbs" aria-label="Хлебные крошки">
      <a href="#top">Главная</a><span>/</span>
      <a href="#catalog">Каталог оборудования</a><span>/</span>
      <a :href="item.section.href">{{ item.section.title }}</a>
    </nav>
    <article class="product-sheet">
      <section class="gallery" aria-label="Фотографии товара">
        <button type="button" class="main-image" @click="viewer.open()" aria-label="Увеличить фотографию">
          <img :src="item.photo" :alt="item.title">
          <span><ShopIcon name="expand" /></span>
        </button>
      </section>
      <div class="info">
        <p class="eyebrow">{{ item.type }}</p>
        <h1>{{ item.name }}</h1>
        <p class="description">{{ item.description }}</p>
        <span v-if="item.stock" class="available">В наличии</span>
        <div class="actions">
          <CartAction :item="item" />
          <button v-if="quantities[item.id]" class="button button-primary to-cart" type="button" @click="$emit('open-cart')">В корзину <ShopIcon name="arrow" :size="18" /></button>
          <button v-else class="button consult" type="button" @click="$emit('consult')">Консультация</button>
        </div>
        <button v-if="quantities[item.id]" type="button" class="question" @click="$emit('consult')">Задать вопрос об оборудовании</button>
      </div>
    </article>
    <div class="below">
      <section class="details">
        <h2>Подробное описание</h2>
        <p>{{ item.details }}</p>
      </section>
      <section class="benefits">
        <h2>Преимущества</h2>
        <ul>
          <li v-for="point in item.advantages" :key="point">
            <span><ShopIcon name="check" :size="16" /></span>
            {{ point }}
          </li>
        </ul>
      </section>
      <section class="specs">
        <h2>Характеристики</h2>
        <dl>
          <div><dt>Наименование</dt><dd>{{ item.title }}</dd></div>
          <div><dt>Производитель</dt><dd>ПКФ «БК-студия»</dd></div>
          <div v-if="item.index"><dt>Индекс</dt><dd>{{ item.index }}</dd></div>
          <div v-for="(value, key) in item.specs" :key="key"><dt>{{ key }}</dt><dd>{{ value }}</dd></div>
        </dl>
      </section>
      <aside class="related">
        <h2>В этом разделе</h2>
        <a v-if="related" class="other" :href="related.href">
          <strong>{{ related.name }}</strong>
          <ShopIcon name="right" :size="18" />
        </a>
        <a :href="item.section.href" class="view-all">{{ item.section.title }} →</a>
        <a v-if="!related" href="#catalog" class="view-all">Все направления →</a>
      </aside>
    </div>

    <AppDialog ref="viewer" class="viewer" title-id="photo-title" :title="item.name" close-label="Закрыть фотографию">
      <img :src="item.photo" :alt="item.title">
    </AppDialog>
  </div>
</template>

<style scoped>
.product-page { padding-block: 26px 65px; }
.crumbs { display: flex; flex-wrap: wrap; gap: 5px 10px; font-size: .84rem; color: var(--muted); margin-bottom: 24px; }
.crumbs a:hover { color: var(--blue-dark); text-decoration: underline; }
.product-sheet, .below { display: grid; grid-template-columns: minmax(0, .97fr) minmax(0, 1.03fr); gap: 20px; }
.gallery, .info, .below > * { background: white; border-radius: 17px; border: 1px solid var(--border); }
.gallery { display: flex; flex-direction: column; padding: 18px; gap: 13px; }
.main-image { display: grid; place-items: center; position: relative; flex: 1; background: white; border: 0; padding: 8px; cursor: zoom-in; }
.main-image img { width: 100%; height: clamp(270px, 26vw, 352px); object-fit: contain; }
.main-image span { display: grid; place-items: center; position: absolute; right: 0; top: 0; background: #edf3fff2; color: var(--blue-dark); width: 38px; height: 38px; border-radius: 9px; }
.main-image:hover span { background: var(--blue); color: white; }
.info { padding: clamp(24px, 3vw, 44px); display: flex; align-items: flex-start; flex-direction: column; }
.eyebrow { color: var(--blue-dark); overflow-wrap: anywhere; }
h1 { margin: 14px 0 20px; font-size: clamp(1.7rem, 2.45vw, 2.32rem); line-height: 1.16; letter-spacing: -.025em; }
.description { color: #44546f; line-height: 1.65; padding-bottom: 20px; }
h2 { font: 700 1.23rem/1.3 var(--font-display); }
.available { margin-bottom: 18px; color: #087044; font-size: .84rem; font-weight: 600; }
.available::before { content: ''; display: inline-block; vertical-align: middle; background: #23ae72; border-radius: 50%; width: 8px; height: 8px; margin-right: 7px; }
.actions { border-top: 1px solid var(--border); padding-top: 22px; margin-top: auto; display: flex; width: 100%; flex-wrap: wrap; gap: 10px; }
.actions > * { flex: 1 1 154px; padding-inline: 8px; min-height: 51px; }
.consult { color: var(--blue-dark); border: 1px solid #c1d5ff; background: var(--pale-blue); }
.consult:hover { background: #dce8ff; }
.to-cart { gap: 9px; }
.question { margin-top: 17px; padding: 0; background: none; border: 0; color: var(--blue-dark); font-size: .85rem; font-weight: 600; }
.question:hover { text-decoration: underline; }
.below { margin-top: 20px; grid-template-columns: minmax(0,1.35fr) minmax(0,1fr); align-items: start; }
.below > * { padding: clamp(20px, 2.15vw, 32px); }
.details, .benefits { align-self: stretch; }
.details p, .benefits ul { margin: 15px 0 0; color: #384967; line-height: 1.7; font-size: .96rem; }
.benefits ul { display: grid; gap: 12px; list-style: none; padding: 0; }
.benefits li { display: grid; grid-template-columns: 24px minmax(0,1fr); gap: 12px; }
.benefits li span { display: grid; place-items: center; border-radius: 50%; width: 24px; height: 24px; color: #146f54; background: #dff6ea; }
dl { margin: 20px 0 0; }
dl div { display: grid; grid-template-columns: 35% 1fr; gap: 18px; padding: 12px 0; border-top: 1px solid #e6ecf5; font-size: .89rem; overflow-wrap: anywhere; }
dl div:last-child { padding-bottom: 0; }
dt { color: var(--muted); }
dd { margin: 0; font-weight: 600; }
.related { display: grid; gap: 20px; }
.other { display: grid; grid-template-columns: 1fr auto; align-items: center; gap: 14px; padding-block: 13px; border-block: 1px solid #e6ecf5; font-size: .94rem; line-height: 1.35; overflow-wrap: anywhere; }
.other:hover { color: var(--blue); }
.related .view-all { font-size: .86rem; overflow-wrap: anywhere; }
.viewer { width: min(940px,calc(100% - 32px)); max-height: 94dvh; }
.viewer img { width: 100%; height: min(68dvh, 650px); object-fit: contain; }
.viewer :deep(h2) { font-size: 1.13rem; }
@media (max-width: 860px) {
  .product-sheet, .below { grid-template-columns: minmax(0,1fr); gap: 12px; }
  .below { margin-top: 12px; }
  .gallery { padding: 13px; }
  .main-image img { height: clamp(188px, 50vw, 310px); }
  .info { padding: 22px; }
}
@media (max-width: 520px) {
  .product-page { padding-block: 16px 36px; }
  .crumbs { font-size: .76rem; margin-bottom: 15px; }
  .info { padding: 19px; }
  h1 { font-size: clamp(1.23rem, 5.7vw, 1.6rem); margin-block: 10px 12px; }
  .description, .details p, .benefits ul { font-size: .9rem; }
  .actions { padding-top: 16px; }
  .actions > * { flex-basis: 100%; min-height: 46px; }
  dl div { grid-template-columns: minmax(0,1fr); gap: 5px; }
}
</style>
