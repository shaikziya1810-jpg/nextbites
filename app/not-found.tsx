import Link from "next/link";

export default function NotFound() {
  return (
    <main className="container">
      <h1>Recipe not found</h1>
      <p>Sorry, we couldn't find that recipe.</p>
      <Link href="/">Back to all recipes</Link>
    </main>
  );
}
