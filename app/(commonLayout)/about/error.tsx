"use client"

import { useEffect } from "react"

export default function AboutError({
    error,
    reset
}: {
    error: Error & {digest?: string}
    reset: () => void
}){
    useEffect(()=> {
        console.error(error)
    },[error]);
    return (
        <div className="flex flex-col min-h-screen items-center justify-center">
            <h1 className="font-bold text-3xl">Something went wrong: Please try again</h1>
            <button onClick={() => reset()}>Try again</button>
        </div>
    )
}