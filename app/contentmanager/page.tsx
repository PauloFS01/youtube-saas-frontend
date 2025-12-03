import Link from "next/link";

export default function ContentManager() {
  return (
    <main className="flex-1 p-6 flex justify-center items-start">
      <div className="w-full max-w-4xl flex flex-col gap-4">
        <Link href="/mylists"> My Lists</Link>
        <Link href="/"> Home </Link>
        <Link href="/login"> Login </Link>
      </div>
    </main>
  );
}
