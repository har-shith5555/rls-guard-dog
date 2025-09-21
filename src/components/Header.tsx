import Link from 'next/link';

export default function Header() {
  return (
    <header className="p-4 bg-gray-100 flex justify-between">
      <h1 className="text-xl font-bold">RLS Guard Dog</h1>
      <nav>
        <Link href="/">Home</Link> | <Link href="/teacher">Teacher</Link>
      </nav>
    </header>
  );
}
