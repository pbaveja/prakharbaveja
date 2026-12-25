import Link from 'next/link'

import { Markers } from '@/components/Frame'

function NavLink({ href, children }) {
  return (
    <Link href={href} className="transition-colors hover:text-accent">
      {children}
    </Link>
  )
}

export function Footer() {
  return (
    <footer className="label relative flex flex-none flex-col justify-between gap-3 border-t border-rule px-5 py-8 sm:flex-row sm:px-8">
      <Markers edge="top" />
      <div className="flex flex-wrap gap-x-6 gap-y-1">
        <NavLink href="/">Home</NavLink>
        <NavLink href="/articles">Articles</NavLink>
        <NavLink href="/projects">Projects</NavLink>
        <NavLink href="https://cv.prakharbaveja.com">Résumé</NavLink>
        {/* <NavLink href="/uses">Uses</NavLink> */}
      </div>
      <p>&copy; {new Date().getFullYear()} Prakhar Baveja</p>
    </footer>
  )
}
