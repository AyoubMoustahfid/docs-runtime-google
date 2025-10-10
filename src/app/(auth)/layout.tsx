import React, { ReactNode } from 'react'

type Props = {
    children: ReactNode
}

const AuthLayout = ({children}: Props) => {
  return (
    <div className="flex flex-col gap-y-4">
        <nav className="w-full bg-red-500">
            Auth navbar
        </nav>
        {children}
    </div>
  )
}

export default AuthLayout