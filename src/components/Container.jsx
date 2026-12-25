import clsx from 'clsx'

/** Page content, inset from the frame drawn by `Layout`. */
export function Container({ className, children }) {
  return <div className={clsx('px-5 sm:px-8', className)}>{children}</div>
}
