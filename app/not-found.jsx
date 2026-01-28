import Link from 'next/link'

export default function NotFound() {
    return (
        <div className='flex min-h-screen items-center justify-center'>
            <div className='text-center font-bold'>
                <h2>Not Found</h2>
                <p>Could not find requested resource</p>
                <div className='my-3'>
                    <Link href="/" className='bg-gray-500 p-2 rounded'>Return Home</Link>
                </div>
            </div>
        </div>
    )
}