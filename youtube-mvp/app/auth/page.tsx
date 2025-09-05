'use client'

import { signIn } from "next-auth/react"
import { useState } from "react"

export default function AuthPage() {
  const [email, setEmail] = useState('')
  return (
    <div className="max-w-md mx-auto">
      <h1 className="text-xl font-semibold mb-4">Sign in</h1>
      <input
        className="w-full px-3 py-2 rounded bg-neutral-900 border border-neutral-800"
        placeholder="you@example.com"
        type="email"
        value={email}
        onChange={e => setEmail(e.target.value)}
      />
      <button
        className="mt-3 px-3 py-2 rounded bg-white text-black"
        onClick={() => signIn('email', { email })}
      >
        Send magic link
      </button>
    </div>
  )
}
