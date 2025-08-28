export function setLocalStorage<T>(key: string, value: T) {
    let str: any = value
    if (typeof value === 'object') {
      str = JSON.stringify(value)
    }
    localStorage.setItem(key, str)
  }
  export function getLocalStorage<T>(key: string): T | null {
    const value = localStorage.getItem(key)
    if (value) {
      return JSON.parse(value);
    } else {
      return null
    }
  }
  