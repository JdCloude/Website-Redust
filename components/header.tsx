import { ButtonLink } from "@/common/button";
import { DesktopMenu, MobileMenu } from "./navigation-menu";
import { HeaderFragment } from "@/lib/basehub/fragments";
import Image from "next/image";

export const Header = ({
  header,
}: {
  header: HeaderFragment;
}) => {
  return (
    <header className="sticky left-0 top-0 z-[110] flex w-full flex-col">
      <div className="flex h-[--header-height] items-center bg-transparent">
        <div className="container mx-auto px-4 sm:px-6">
          {/* Card-Nav wrapper (transparent/white with subtle blur) */}
          <div className="mx-auto grid w-full grid-cols-[1fr_max-content_1fr] items-center gap-2 rounded-2xl border border-[--border] bg-white/50 backdrop-blur-sm shadow dark:border-[--dark-border] dark:bg-white/5 px-3 sm:px-4 py-1.5 *:first:justify-self-start">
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
        </div>
      </div>
    </header>
  );
};
