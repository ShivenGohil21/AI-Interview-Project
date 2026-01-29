// import { ReactNode } from 'react'
// import Image from "next/image";
// import { Toaster } from 'sonner';
// import { isAuthenticated } from '@/lib/actions/auth.action';
// import { redirect } from 'next/dist/server/api-utils';

// const RootLayout = ({children}: {children: ReactNode}) => {
//     const isUserAuthenticated = await isAuthenticated();

//     if(!isUserAuthenticated) redirect('/sign-in');
//     return (
//         <div className="root-layout">
//             <nav>
//                 <link href="/" className='flex items=center gap-2'>
//                 <Image src="logo.svg" alt="Logo" width={38} height={32} />

//                 <h2 className='text-primary-100'>PrepWise</h2>
//             </link>
//             </nav>
//             {children}

//             <Toaster />
//         </div>
//     )
// }

// export default RootLayout


import { ReactNode } from 'react'
import Image from "next/image";
import Link from "next/link"; // ✅ Add this import
import { Toaster } from 'sonner';
import { isAuthenticated } from '@/lib/actions/auth.action';
import { redirect } from 'next/navigation'; // ✅ Fix import path

const RootLayout = async ({children}: {children: ReactNode}) => { // ✅ Add async
    const isUserAuthenticated = await isAuthenticated();

    if(!isUserAuthenticated) redirect('/sign-up');
    
    return (
        <div className="root-layout">
            <nav>
                <Link href="/" className='flex items-center gap-2'> {/* ✅ Fix: Link, items-center */}
                    <Image src="/logo.svg" alt="Logo" width={38} height={32} />
                    <h2 className='text-primary-100'>PrepWise</h2>
                </Link> {/* ✅ Add closing tag */}
            </nav>
            {children}

            <Toaster />
        </div>
    )
}

export default RootLayout;