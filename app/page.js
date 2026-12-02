import Link from 'next/link';

export default function Home() {
  return (
    <>
      <h1>NextJS Homework</h1>
      <ul>
        <li><Link href="/counter">Counter</Link></li>
        <li><Link href="/githublink">GitHub Link</Link></li>
        <li><Link href="/store">Store</Link></li>
      </ul>
    </>
  );
}
