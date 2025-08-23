import { HeaderFragment } from "@/lib/basehub/fragments";
import CardNav from "./card-nav";

export const Header = ({
  header,
}: {
  header: HeaderFragment;
}) => {
  const items = [
    {
      label: "Company",
      bgColor: "#0D0716",
      textColor: "#fff",
      links: [
        { label: "About", href: "/company/about", ariaLabel: "About" },
        { label: "Manifesto", href: "/company/manifesto", ariaLabel: "Manifesto" },
      ],
    },
    {
      label: "Products",
      bgColor: "#170D27",
      textColor: "#fff",
      links: [
        { label: "Agents", href: "/products/agents", ariaLabel: "Agents" },
        { label: "Automations", href: "/products/automations", ariaLabel: "Automations" },
        { label: "Personalized Agents", href: "/products/personalized-agents", ariaLabel: "Personalized Agents" },
        { label: "Systems", href: "/products/systems", ariaLabel: "Systems" },
      ],
    },
    {
      label: "Solutions",
      bgColor: "#271E37",
      textColor: "#fff",
      links: [
        { label: "For Founders", href: "/solutions/founders", ariaLabel: "For Founders" },
        { label: "For Marketing", href: "/solutions/marketing", ariaLabel: "For Marketing" },
        { label: "For Sales", href: "/solutions/sales", ariaLabel: "For Sales" },
        { label: "For Developers", href: "/solutions/developers", ariaLabel: "For Developers" },
      ],
    },
  ];

  return (
    <header className="sticky left-0 top-0 z-[110] flex w-full flex-col">
      <div className="container mx-auto px-4 sm:px-6">
        <CardNav items={items} />
      </div>
    </header>
  );
};
