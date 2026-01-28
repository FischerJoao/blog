import Link from "next/link";

export default function Header() {
  return (
    <header>
      <h1 className="text-3xl py-8 font-bold sm:text-4xl sm:py-12">
        <Link href="/">cêLê? </Link>
      </h1>
    </header>
  );
}
