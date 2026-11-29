import Link from "next/link";

export default function Logo() {
  return (
    <Link href="/" className="logo" aria-label="Arrdas LLC home">
      <span className="logo-mark">A</span>
      <span>
        Arrdas<small>LLC · Digital Studio</small>
      </span>
    </Link>
  );
}
