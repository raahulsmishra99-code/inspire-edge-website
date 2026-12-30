import Image from 'next/image';
import Link from 'next/link';

export default function Brand({ onClick }: { onClick?: () => void }) {
  return (
    <Link className="brand" href="/" aria-label="Inspire Edge Ventures home" onClick={onClick}>
      <Image src="/brand/mark.png" width={34} height={34} alt="" unoptimized />
      <span className="brand-type">
        <strong>Inspire Edge</strong>
        <span>Ventures</span>
      </span>
    </Link>
  );
}
