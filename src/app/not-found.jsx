import { Button } from '@/components/Button'
import { Container } from '@/components/Container'

export default function NotFound() {
  return (
    <Container className="pb-20 pt-14 sm:pt-[4.5rem]">
      <p className="label">404</p>
      <h1 className="title mt-4">Page not found</h1>
      <p className="mt-5 text-base">
        Sorry, we couldn’t find the page you’re looking for.
      </p>
      <Button href="/" className="mt-8">
        Go back home
      </Button>
    </Container>
  )
}
