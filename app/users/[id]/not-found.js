import Link from "next/link";

export default function NotFound() {
  return (
    <div>
      <h1>Not Found</h1>
      <p>Sorry, your requested user could not be found</p>
      <Link href="/">Return Home</Link>
    </div>
  );
}
