import clsx from 'clsx'

/** "Pinned", marked by one of the page frame's corner squares in blue. */
export function PinnedLabel({ className }) {
  return (
    <p className={clsx('label flex items-center gap-2.5', className)}>
      <span aria-hidden="true" className="h-[7px] w-[7px] flex-none bg-accent" />
      Pinned
    </p>
  )
}
