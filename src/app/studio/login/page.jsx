'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'

import { Button } from '@/components/Button'

export default function StudioLoginPage() {
  let router = useRouter()
  let [password, setPassword] = useState('')
  let [error, setError] = useState(null)
  let [loading, setLoading] = useState(false)

  async function handleSubmit(event) {
    event.preventDefault()
    setLoading(true)
    setError(null)

    let response = await fetch('/api/studio/login', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ password }),
    })

    setLoading(false)

    if (response.ok) {
      router.push('/studio')
      router.refresh()
      return
    }

    let data = await response.json().catch(() => ({}))
    setError(data.error || 'Something went wrong')
  }

  return (
    <div className="mx-auto flex min-h-screen max-w-sm flex-col justify-center px-4">
      <h1 className="title">
        Studio
      </h1>
      <form
        onSubmit={handleSubmit}
        className="mt-6 flex flex-col gap-4 border border-rule p-6"
      >
        <label className="flex flex-col gap-1 text-sm text-body">
          Passphrase
          <input
            type="password"
            value={password}
            onChange={(event) => setPassword(event.target.value)}
            autoFocus
            required
            className="rounded-none border border-rule bg-white px-3 py-2 text-sm text-heading focus:border-accent focus:outline-none dark:bg-zinc-900"
          />
        </label>
        {error && (
          <p className="text-sm font-medium text-red-600 dark:text-red-400">
            {error}
          </p>
        )}
        <Button type="submit" disabled={loading}>
          {loading ? 'Checking…' : 'Enter'}
        </Button>
      </form>
    </div>
  )
}
