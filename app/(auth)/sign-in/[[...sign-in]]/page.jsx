'use client'

import { SignIn } from '@clerk/nextjs'

export default function Page() {
  return (
    <div className="flex pt-30 justify-center min-h-screen bg-gray-200">
      <SignIn redirectUrl="/dashboard" />
    </div>
  )
}
