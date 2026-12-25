import { ref, reactive, computed } from 'vue'

/** Список позиций, собранных в заявку. Хранится до закрытия вкладки. */
const KEY = 'request_v1'
const items = ref([]) // [{ id, title, qty }]
const save = () => { try { sessionStorage.setItem(KEY, JSON.stringify(items.value)) } catch { /* хранилище недоступно */ } }

/** Черновик формы: только в памяти вкладки, чтобы «Назад» и переход на другую страницу не стирали введённое. */
export const draft = reactive({ name: '', phone: '', email: '', city: '', message: '' })

/** Вызывается после гидратации, чтобы разметка сервера и клиента совпадала. */
export function restoreRequest() {
  try {
    const v = JSON.parse(sessionStorage.getItem(KEY) || '[]')
    if (Array.isArray(v)) items.value = v.filter((x) => x && x.id && x.title).map((x) => ({ id: x.id, title: x.title, qty: String(x.qty || '') }))
  } catch { /* повреждённые данные игнорируем */ }
}

export function useRequest() {
  const has = (id) => items.value.some((x) => x.id === id)
  const remove = (id) => { items.value = items.value.filter((x) => x.id !== id); save() }
  const toggle = (id, title) => {
    if (has(id)) return remove(id)
    items.value = [...items.value, { id, title, qty: '' }]
    save()
  }
  const setQty = (id, qty) => { const x = items.value.find((i) => i.id === id); if (x) { x.qty = qty; save() } }
  const clear = () => { items.value = []; save() }
  return { items, count: computed(() => items.value.length), has, remove, toggle, setQty, clear }
}
