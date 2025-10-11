import { SignInButton } from '@clerk/nextjs'
import React from 'react'

const SignIn = () => {
    return (
        <SignInButton mode='modal'>
            <button>
                SignIn
            </button>
        </SignInButton>
    )
}

export default SignIn
