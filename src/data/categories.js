const icons = import.meta.glob('../assets/catalog/*.svg', { eager: true, import: 'default' })

const sections = [
  ['agroklassy', 'Агротехно\u00adлогические классы', 'Агроклассы', 'Оборудование для школьных агроклассов', 'агро школа сельское хозяйство'],
  ['avtomobilnoe-delo', 'Автомобильное дело', 'Автодело', 'Устройство автомобиля и автомобиле\u00adстроение', 'авто машина двигатель автомобиль'],
  ['bpla', 'БПЛА', 'БПЛА', 'Оборудование для обучения работе с беспилотниками', 'дрон дроны беспилотник квадрокоптер'],
  ['voennoe-delo', 'Военное дело'],
  ['gornoe-delo', 'Горное дело', 'Горное дело', 'Горные машины, геология и охрана труда', 'карьер бурение экскаватор'],
  ['gr-aviaciya', 'Гражданская авиация', 'Авиация'],
  ['zheleznaya-doroga', 'Железная дорога', 'Железная дорога', 'Подвижной состав, путь и безопасность движения', 'поезд железнодорожный жд ржд рельсы'],
  ['medicina', 'Медицинское дело', 'Медицина', 'Оборудование для отработки практических навыков', 'медицина медицинский здравоохранение'],
  ['metallurgiya', 'Металлургия'],
  ['metropoliten', 'Метрополитен', 'Метро'],
  ['neftegazovaya-otrasl', 'Нефтегазовая отрасль', 'Нефть и газ'],
  ['obshchie-kabinety', 'Общие кабинеты'],
  ['povarskoe-delo', 'Поварское дело'],
  ['mchs', 'Пожарная безопасность и спасательные работы', 'МЧС'],
  ['morskoe-delo', 'Морское дело'],
  ['radioteh', 'Радиотехника'],
  ['selskoe-khozyajstvo', 'Сельское хозяйство'],
  ['stroitelnye-materialy', 'Строительные материалы, машины и технологии', 'Строительство'],
  ['toplivno-ehnergeticheskij-kompleks', 'Топливно-энерге\u00adтический комплекс', 'ТЭК'],
  ['school', 'Школы'],
  ['worldskills-russia', 'Профессио\u00adналы'],
  ['prof', 'Профессио\u00adналитет'],
  ['demo-ehkzamen', 'Демонстра\u00adционный экзамен', 'Демоэкзамен'],
  ['dosaaf', 'ДОСААФ'],
]

export const categories = sections.map(([slug, cardTitle, shortTitle, description = '', keywords = '']) => {
  // Мягкие переносы нужны только на узких карточках.
  const title = cardTitle.replaceAll('\u00ad', '')
  return {
    slug, title, cardTitle, shortTitle: shortTitle || title, description, keywords,
    image: icons['../assets/catalog/' + slug + '.svg'],
    href: '#catalog/' + slug,
  }
})

export const popular = ['avtomobilnoe-delo', 'zheleznaya-doroga', 'agroklassy', 'bpla', 'gornoe-delo', 'medicina']
  .map(slug => categories.find(category => category.slug === slug))

export function normalize(text) {
  return text.toLocaleLowerCase('ru').replaceAll('\u00ad', '').replaceAll('ё', 'е').trim()
}
