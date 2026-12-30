import Image from 'next/image';

export default function Brand() {
  return (
    <a className="brand" href="#home" aria-label="Inspire Edge Ventures home">
      <Image src="/brand/mark.png" width={34} height={34} alt="" unoptimized />
      <span className="brand-type">
        <strong>Inspire Edge</strong>
        <span>Ventures</span>
      </span>
    </a>
  );
}
