import { useState } from 'react'

export function useLocalStorage<T>(key: string, initialValue: T) {
  const [storedValue, setStoredValue] = useState<T>(() => {
    try {
      const item = window.localStorage.getItem(key)
      return item ? JSON.parse(item) : initialValue
    } catch (error) {
      console.error(error)
      return initialValue
    }
  })

  const setValue = (value: T | ((val: T) => T)) => {
    // console.log('setValue')
    try {
      // const valueToStore = value instanceof Function ? value(storedValue) : value
      setStoredValue((config) => {
        const valueToStore = value instanceof Function ? value(config) : value
        window.localStorage.setItem(key, JSON.stringify(valueToStore))
        // console.log('save localStorage')
        // console.log('set', JSON.stringify(valueToStore))

        return valueToStore
      })
    } catch (error) {
      console.log(error)
    }
  }
  // console.log('storedValue:', storedValue)

  return [storedValue, setValue] as const
}
