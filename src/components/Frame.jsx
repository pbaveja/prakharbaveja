import clsx from 'clsx'

/**
 * The small squares that pin a horizontal rule to the page frame. Place inside
 * a `relative` full-width element. They only show once the frame itself does.
 */
export function Markers({ edge = 'bottom' }) {
  let className = clsx(
    'pointer-events-none absolute hidden h-[7px] w-[7px] bg-marker frame:block',
    edge === 'top' ? '-top-1' : '-bottom-1',
  )

  return (
    <>
      <span aria-hidden="true" className={clsx(className, '-left-1')} />
      <span aria-hidden="true" className={clsx(className, '-right-1')} />
    </>
  )
}

/** A full-width section of the page, closed off by a rule. */
export function Band({ as: Component = 'section', className, children }) {
  return (
    <Component className={clsx('relative border-b border-rule', className)}>
      {children}
      <Markers />
    </Component>
  )
}

/**
 * A grid whose cells are separated by rules instead of boxes: one column on
 * phones, then two, then three. Cells use `RuledGridCell`.
 */
export function RuledGrid({ children }) {
  return (
    // The last row's rule sits on top of the footer's.
    <ul
      role="list"
      className="-mb-px grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3"
    >
      {children}
    </ul>
  )
}

export function RuledGridCell({ className, children }) {
  return (
    <li
      className={clsx(
        'border-b border-rule sm:border-r sm:max-lg:[&:nth-child(2n)]:border-r-0 lg:[&:nth-child(3n)]:border-r-0',
        className,
      )}
    >
      {children}
    </li>
  )
}
