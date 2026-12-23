import records from './products.json'
import catalog from './catalog.json'
import { categories, normalize } from './categories.js'

function clean(text) {
  return normalize(text).replace(/[^\p{L}\d]+/gu, ' ').trim()
}

// Only products with a full description have their own route.
export const pages = new Map(records.map(record => [record.id, record]))
const photoRoot = import.meta.env.BASE_URL + 'products/'
export const products = catalog.all.map(id => {
  const page = pages.get(id)
  const record = page || catalog.listings[id]
  const groups = categories.filter(group => catalog.sections[group.slug].includes(id))
  const section = page ? groups.find(group => group.slug === page.slug) : groups[0]
  const prefix = record.type + ' «'
  const name = record.name || (record.title.startsWith(prefix) && record.title.endsWith('»')
    ? record.title.slice(prefix.length, -1) : record.title)
  return {
    ...record, id, name, section, photo: photoRoot + id + '.webp',
    hasPage: Boolean(page),
    href: page ? '#product/' + id : section.href + '/item/' + id,
    search: clean([name, record.title, record.type, id, record.index, record.description,
      ...groups.flatMap(group => [group.title, group.shortTitle, group.keywords])].join(' ')),
  }
})
export const byId = new Map(products.map(item => [item.id, item]))
export const sections = categories.map(section => ({
  ...section, items: catalog.sections[section.slug].map(id => byId.get(id)),
  search: clean([section.title,section.shortTitle,section.description,section.keywords].join(' ')),
}))

export function searchItems(query, items = products) {
  const phrase = clean(query)
  if (!phrase) return query.trim() ? [] : items
  const words = phrase.split(' ')
  const hits = items.filter(item => words.every(word => item.search.includes(word)))
  const rank = item => {
    const title = clean(item.name || item.title)
    if (title.startsWith(phrase)) return 0
    if (title.includes(phrase)) return 1
    if (words.every(word => title.includes(word))) return 2
    return 3
  }
  return hits.sort((a,b) => rank(a) - rank(b))
}

export function countLabel(n, one, few, many) {
  return n + ' ' + (n % 100 >= 11 && n % 100 <= 14 ? many : n % 10 === 1 ? one : [2,3,4].includes(n % 10) ? few : many)
}
