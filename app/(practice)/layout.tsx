import { Button } from "@/components/ui/button"
import Link from "next/link"

export default function PracticeLayout({
    children,
    marketingSlot,
    salesSlot
}: {
    children: React.ReactNode,
    marketingSlot: React.ReactNode,
    salesSlot: React.ReactNode
}) {
    return (
        <div className="flex flex-col gap-5">
            <div className="max-w-2xl flex gap-5 border border-red-500 ml-10">
                <Link className="hover:underline" href="/development">Development</Link>
                <Link className="hover:underline" href="/marketing">Marketing</Link>
                <Link className="hover:underline" href="/marketing/settings">Settings</Link>
                <Link className="hover:underline" href="/sales">Sales</Link>
            </div>
            <div className="max-w-4xl bg-gray-900 flex gap-24 p-10 m-10">
                { marketingSlot }
                { salesSlot }
            </div>
                { children }
        </div>
        // <div>
        //     <nav className="flex gap-10 m-8">
        //         <Link className="hover:underline" href="/development">Develpment</Link>
        //         <Link className="hover:underline" href="/marketing">Marketing</Link>
        //         <Link className="hover:underline" href="/marketing/settings">Settings</Link>
        //         <Link className="hover:underline" href="/sales">sales</Link>
        //     </nav>
        //     { children }
        // </div>
    )
}