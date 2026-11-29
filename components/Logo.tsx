import Link from "next/link";
import LogoMark from "./LogoMark";

export default function Logo() {
  return (
    <Link href="/" className="logo" aria-label="Arrdas LLC home">
      <LogoMark className="logo-mark" />
      <span className="logo-text">
        <span className="logo-word">Arrdas<i className="logo-dot" /></span>
        <small>LLC · Digital Studio</small>
      </span>
    </Link>
  );
}
