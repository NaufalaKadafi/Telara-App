import { PixelWipe } from "@/components/telara/pixel-wipe";

export default function Template({ children }: { children: React.ReactNode }) {
  return (
    <>
      {children}
      <PixelWipe />
    </>
  );
}
