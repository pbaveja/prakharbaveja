import { Container } from '@/components/Container'
import { Band } from '@/components/Frame'

/**
 * A title and intro, then the page's content. `flush` lets the content run to
 * the edges of the frame, for lists and grids that draw their own rules.
 */
export function SimpleLayout({ title, intro, flush = false, children }) {
  return (
    <>
      <Band as="header" className="px-5 pb-12 pt-14 sm:px-8 sm:pt-[4.5rem]">
        <h1 className="title max-w-3xl text-balance">{title}</h1>
        <p className="mt-5 max-w-2xl text-sm sm:text-base">{intro}</p>
      </Band>
      {children &&
        (flush ? (
          children
        ) : (
          <Container className="py-16">{children}</Container>
        ))}
    </>
  )
}
