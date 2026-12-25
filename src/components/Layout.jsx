import { Footer } from '@/components/Footer'
import { Header } from '@/components/Header'

export function Layout({ children }) {
  return (
    <div className="relative isolate mx-auto flex w-full max-w-[1056px] flex-col border-rule frame:border-x">
      <Header />
      <main className="flex-auto">{children}</main>
      <Footer />
    </div>
  )
}
