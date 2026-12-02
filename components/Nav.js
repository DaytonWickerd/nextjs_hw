import Link from 'next/link';

export default function Nav() {
  return (
    <nav className="nav">
      <Link href="/">Home</Link>
      <Link href="/counter">Counter</Link>
      <Link href="/githublink">GitHub Link</Link>
      <Link href="/store">Store</Link>
    </nav>
  );
}
