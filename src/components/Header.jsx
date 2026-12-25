'use client'

import { useEffect, useState } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useTheme } from 'next-themes'
import {
  Popover,
  PopoverButton,
  PopoverBackdrop,
  PopoverPanel,
} from '@headlessui/react'
import clsx from 'clsx'

import { Markers } from '@/components/Frame'
import avatarImage from '@/images/avatarPrakharSmallBlack.jpeg'

function CloseIcon(props) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" {...props}>
      <path
        d="m17.25 6.75-10.5 10.5M6.75 6.75l10.5 10.5"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  )
}

function useIsActive(href) {
  let pathname = usePathname()

  // An article counts as being inside Articles.
  return pathname === href || pathname.startsWith(`${href}/`)
}

function MobileNavItem({ href, children }) {
  let isActive = useIsActive(href)

  return (
    <li>
      <PopoverButton
        as={Link}
        href={href}
        aria-current={isActive ? 'page' : undefined}
        className={clsx(
          'block py-3 font-serif text-xl transition-colors',
          isActive ? 'text-accent' : 'text-heading hover:text-accent',
        )}
      >
        {children}
      </PopoverButton>
    </li>
  )
}

function MobileNavigation(props) {
  return (
    <Popover {...props}>
      <PopoverButton className="label py-2 transition-colors hover:text-accent">
        Menu
      </PopoverButton>
      <PopoverBackdrop
        transition
        className="fixed inset-0 z-50 bg-zinc-900/40 duration-150 data-[closed]:opacity-0 data-[enter]:ease-out data-[leave]:ease-in dark:bg-black/80"
      />
      <PopoverPanel
        focus
        transition
        className="fixed inset-x-4 top-4 z-50 origin-top border border-rule bg-paper p-6 duration-150 data-[closed]:scale-95 data-[closed]:opacity-0 data-[enter]:ease-out data-[leave]:ease-in dark:bg-ink"
      >
        <div className="flex flex-row-reverse items-center justify-between">
          <PopoverButton aria-label="Close menu" className="-m-2 p-2">
            <CloseIcon className="h-6 w-6 text-muted" />
          </PopoverButton>
          <h2 className="label">Navigation</h2>
        </div>
        <nav className="mt-4">
          <ul className="divide-y divide-rule border-t border-rule">
            <MobileNavItem href="/">Home</MobileNavItem>
            <MobileNavItem href="/articles">Articles</MobileNavItem>
            <MobileNavItem href="/projects">Projects</MobileNavItem>
            <MobileNavItem href="/spotify">
              Spotify&nbsp;x&nbsp;Me
            </MobileNavItem>
            {/* <MobileNavItem href="/speaking">Speaking</MobileNavItem> */}
            {/* <MobileNavItem href="/uses">Uses</MobileNavItem> */}
          </ul>
        </nav>
      </PopoverPanel>
    </Popover>
  )
}

function NavItem({ href, children }) {
  let isActive = useIsActive(href)

  return (
    <li>
      <Link
        href={href}
        aria-current={isActive ? 'page' : undefined}
        className={clsx(
          'label block border-b py-1 transition-colors',
          isActive
            ? 'border-accent text-accent'
            : 'border-transparent hover:text-accent',
        )}
      >
        {children}
      </Link>
    </li>
  )
}

function DesktopNavigation(props) {
  return (
    <nav {...props}>
      <ul className="flex gap-7">
        <NavItem href="/">Home</NavItem>
        <NavItem href="/articles">Articles</NavItem>
        <NavItem href="/projects">Projects</NavItem>
        <NavItem href="/spotify">Spotify&nbsp;x&nbsp;Me</NavItem>
        {/* <NavItem href="/speaking">Speaking</NavItem> */}
        {/* <NavItem href="/uses">Uses</NavItem> */}
      </ul>
    </nav>
  )
}

function ThemeToggle() {
  let { resolvedTheme, setTheme } = useTheme()
  let otherTheme = resolvedTheme === 'dark' ? 'light' : 'dark'
  let [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
  }, [])

  return (
    <button
      type="button"
      aria-label={mounted ? `Switch to ${otherTheme} theme` : 'Toggle theme'}
      className="label py-2 transition-colors hover:text-accent"
      onClick={() => setTheme(otherTheme)}
    >
      {/* Both names are rendered and CSS picks one, so the server's markup is
          right whichever theme the visitor is on. */}
      <span className="dark:hidden">Dark</span>
      <span className="hidden dark:inline">Light</span>
    </button>
  )
}

export function Header() {
  let isHomePage = usePathname() === '/'

  return (
    <header className="sticky top-0 z-40 grid h-[72px] flex-none grid-cols-[1fr_auto] items-center border-b border-rule bg-paper px-5 sm:px-8 md:grid-cols-[1fr_auto_1fr] dark:bg-ink">
      <div>
        {/* The home page shows its own, larger one above the name. */}
        {!isHomePage && (
          <Link href="/" aria-label="Home" className="block w-9">
            <Image
              src={avatarImage}
              alt=""
              sizes="2.25rem"
              className="h-9 w-9 object-cover"
              priority
            />
          </Link>
        )}
      </div>
      <DesktopNavigation className="hidden md:block" />
      <div className="flex gap-6 justify-self-end">
        <MobileNavigation className="md:hidden" />
        <ThemeToggle />
      </div>
      <Markers />
    </header>
  )
}
