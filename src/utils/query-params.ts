export const getQuery = (key: string) => {
  const query = new URLSearchParams(window.location.search)
  const value = query.get(key) || ''
  return value
}
