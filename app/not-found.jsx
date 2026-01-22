import Link from 'next/link'

export default function NotFound() {
    return (
        <div className='flex min-h-screen items-center justify-center'>
            <div className='text-center font-bold'>
                <h2>Not Found</h2>
                <p>Could not find requested resource</p>
                <Link href="/">Return Home</Link>
            </div>
        </div>
    )
}