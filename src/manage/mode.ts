export const designerMode = (params: URLSearchParams): 'manage' | 'project' | 'legacy' => {
  if (params.get('flowformMode') === 'manage') return 'manage'
  if (params.get('flowformMode') === 'project' || Boolean(params.get('returnTo') && params.get('formCode')))
    return 'project'
  return 'legacy'
}
