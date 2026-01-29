import { isAuthenticated } from '@/lib/actions/auth.action'
import React, { ReactNode } from 'react'
import { redirect } from "next/navigation";

const AuthLayout = async ({children}: {children: ReactNode}) => {
    // Check authentication status
    let isUserAuthenticated = false;
    try {
        isUserAuthenticated = await isAuthenticated();
    } catch (error) {
        // If there's any error checking auth, allow access to auth pages
        // This is important - users should always be able to sign in
        console.error('Auth check error (allowing access):', error);
        isUserAuthenticated = false;
    }
    
    // Only redirect authenticated users away from auth pages
    // This prevents already-logged-in users from seeing sign-in/sign-up
    // Note: redirect() throws NEXT_REDIRECT which is expected - don't catch it
    if(isUserAuthenticated === true) {
        redirect('/');
    }
    
    return(
        <div className='auth-layout'>{children}</div>
    )
}

export default AuthLayout