import Link from "next/link";

export default function Home() {
  return (
    <main className="flex flex-col text-white gap-6 min-h-screen items-center justify-center font-sans">
      <Link href="/mylists"> My Lists </Link>
      <Link href="/contentmanager"> Content Manager </Link>
      <Link href="/login"> Login </Link>
    </main>
  );
}
