import Image from "next/image";

export default function GammaFlixLogo({
  className = "h-8 w-auto",
  priority = false,
}) {
  return (
    <Image
      src="/images/gammaflix-brand.png"
      alt="GammaFlix"
      width={1600}
      height={314}
      priority={priority}
      className={`block ${className} select-none object-contain drop-shadow-[0_2px_10px_rgba(234,36,39,0.22)]`}
    />
  );
}
