import { ButtonLink } from "@/common/button";
import { DesktopMenu, MobileMenu } from "./navigation-menu";
import { HeaderFragment } from "@/lib/basehub/fragments";
import Image from "next/image";
import GlassSurface from "./glass-surface";

export const Header = ({
  header,
}: {
  header: HeaderFragment;
}) => {
  return (
    <header className="sticky left-0 top-0 z-[110] flex w-full flex-col">
      <div className="flex h-[--header-height] items-center bg-transparent">
        <div className="container mx-auto px-4 sm:px-6">
          <GlassSurface width="100%" height={64} borderRadius={28} backgroundOpacity={0.06} saturation={1.4} className="px-2 sm:px-4">
            <div className="mx-auto grid w-full grid-cols-[1fr_max-content_1fr] items-center gap-2 *:first:justify-self-start">
            <ButtonLink unstyled className="flex items-center ring-offset-2" href="/">
              <Image
                src="/redust-logo.png"
                alt="Redust Logo"
                width={120}
                height={40}
                priority
                className="w-auto h-10 object-contain"
              />
            </ButtonLink>
            <DesktopMenu {...header} />
            <MobileMenu {...header} />
            </div>
          </GlassSurface>
        </div>
      </div>
    </header>
  );
};
