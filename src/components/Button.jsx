import Link from 'next/link'
import clsx from 'clsx'

const variantStyles = {
  primary: 'border-heading text-heading',
  secondary: 'border-rule text-body',
}

export function Button({ variant = 'primary', className, ...props }) {
  className = clsx(
    'inline-flex items-center justify-center gap-2 border px-3.5 py-2 text-2xs uppercase tracking-[0.06em] transition-colors hover:border-accent hover:bg-accent hover:text-on-accent disabled:pointer-events-none disabled:opacity-50',
    variantStyles[variant],
    className,
  )

  return typeof props.href === 'undefined' ? (
    <button className={className} {...props} />
  ) : (
    <Link className={className} {...props} />
  )
}
