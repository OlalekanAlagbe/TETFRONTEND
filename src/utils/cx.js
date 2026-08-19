/**
 * Join class names, dropping anything falsy.
 *
 *   cx('btn', isActive && 'btn-active')  ->  'btn btn-active'
 *
 * That's the whole utility. It exists so components can do conditional classes
 * without template-literal soup, not because we need a class-name library.
 */
export function cx(...classes) {
  return classes.filter(Boolean).join(' ')
}
