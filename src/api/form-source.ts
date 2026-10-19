export const useExpressForms = (returnTo: string): boolean => {
  try {
    const source = new URL(returnTo)
    return source.origin === 'http://localhost:3001' && source.pathname.replace(/\/$/, '') === '/form-builder'
  } catch {
    return false
  }
}
