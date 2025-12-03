import Link from "next/link";
import { Home, Plus, List, Settings } from "lucide-react";

export default function Sidebar(){
    return(
        <aside className="flex flex-col w-80 max-h-screen border-r border-solid border-zinc-700">
            <div className="flex h-full flex-col justify-between bg-zinc-900 p-4">
                <div className="flex flex-col gap-4">
                    <Link href="/" className="flex items-center gap-2">
                        <div className="size-4 bg-white rounded-sm" />
                        <h1 className="text-white text-base font-medium leading-normal">ContentApp</h1>
                    </Link>
                    <div className="flex flex-col gap-2">
                        <button className="flex items-center gap-3 px-3 py-2 rounded-lg bg-zinc-800">
                            <Plus className="size-5 text-white" />
                            <p className="text-white text-sm font-medium leading-normal">New List</p>
                        </button>
                        <Link href="/mylists" className="flex items-center gap-3 px-3 py-2">
                            <List className="size-5 text-white" />
                            <p className="text-white text-sm font-medium leading-normal">My Lists</p>
                        </Link>
                        <Link href="/contentmanager" className="flex items-center gap-3 px-3 py-2">
                            <Home className="size-5 text-white" />
                            <p className="text-white text-sm font-medium leading-normal">Content Manager</p>
                        </Link>
                    </div>
                </div>
                <div className="flex flex-col gap-1">
                    <Link href="/settings" className="flex items-center gap-3 px-3 py-2">
                        <Settings className="size-5 text-white" />
                        <p className="text-white text-sm font-medium leading-normal">Settings</p>
                    </Link>
                </div>
            </div>
        </aside>
    )
}