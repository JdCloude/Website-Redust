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
    <header className="sticky left-0 top-0 z-[110] flex w-full flex-col border-b border-[--border] bg-[--surface-primary] dark:border-[--dark-border] dark:bg-[--dark-surface-primary]">
      <div className="flex h-[--header-height] bg-[--surface-primary] dark:bg-[--dark-surface-primary]">
        <div className="container mx-auto grid w-full grid-cols-[1fr_max-content_1fr] place-items-center content-center items-center px-6 *:first:justify-self-start">
          <ButtonLink unstyled className="flex items-center ring-offset-2" href="/">
            {/* Logo para tema claro */}
            <Image
              src="/redust-logo.png"
              alt="Redust Logo"
              width={120}
              height={40}
              priority
              className="w-auto h-10 object-contain dark:hidden"
            />
            {/* Logo para tema oscuro */}
            <Image
              src="/placeholder-logo (2).png"
              alt="Redust Logo Dark"
              width={120}
              height={40}
              priority
              className="w-auto h-10 object-contain hidden dark:block"
            />
          </ButtonLink>
          <DesktopMenu {...header} />
          <MobileMenu {...header} />
        </div>
      </div>
    </header>
  );
};
