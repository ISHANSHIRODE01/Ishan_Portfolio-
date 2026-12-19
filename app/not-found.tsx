import Link from "next/link";

export default function NotFound() {
  return <main className="wrap error-page" id="main">
    <h1>Page not found</h1>
    <Link href="/#projects" className="primary">Back to projects</Link>
  </main>;
}
