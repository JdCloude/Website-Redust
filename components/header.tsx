import { HeaderFragment } from "@/lib/basehub/fragments";
import GlassSurface from "./glass-surface";
import NavLiquid from "./nav-liquid";

export const Header = ({
  header,
}: {
  header: HeaderFragment;
}) => {
  return (
    <header className="sticky left-0 top-0 z-[110] flex w-full flex-col">
      <div className="flex h-[--header-height] items-center bg-transparent">
        <div className="container mx-auto px-4 sm:px-6">
          <GlassSurface width="100%" height={64} borderRadius={28} backgroundOpacity={0.08} saturation={1.5} className="overflow-visible">
            <NavLiquid />
          </GlassSurface>
        </div>
      </div>
    </header>
  );
};
