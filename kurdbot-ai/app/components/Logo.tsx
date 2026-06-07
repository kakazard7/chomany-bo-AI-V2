import Image from "next/image";

export function Logo({ size = 48 }: { size?: number }) {
  return (
    <div
      style={{
        width: size,
        height: size,
        borderRadius: "50%",
        overflow: "hidden",
        animation: "k-glow 3s ease-in-out infinite",
        flexShrink: 0,
      }}
      className="flex items-center justify-center"
    >
      <Image src="/logo.png" alt="Chomany-Bot AI" width={size} height={size} className="object-cover w-full h-full" />
    </div>
  );
}
