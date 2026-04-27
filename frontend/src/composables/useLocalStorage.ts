import { ref, watch, type Ref } from 'vue'

export function useLocalStorage<T>(key: string, defaultValue: T): Ref<T> {
  const data = ref<T>(defaultValue) as Ref<T>

  const storedValue = localStorage.getItem(key)
  if (storedValue) {
    try {
      data.value = JSON.parse(storedValue)
    } catch {
      data.value = defaultValue
    }
  }

  watch(
    data,
    (newValue) => {
      localStorage.setItem(key, JSON.stringify(newValue))
    },
    { deep: true }
  )

  return data
}
