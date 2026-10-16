import Link from "next/link";
import type { ComponentProps, ReactNode } from "react";
import { Icon, type IconName } from "@/components/ui/Icon";

type Variant = "solid" | "outline" | "quiet" | "text";

type Props = {
  href: string;
  children: ReactNode;
  variant?: Variant;
  icon?: IconName;
  external?: boolean;
  download?: boolean;
  className?: string;
  transitionTypes?: string[];
} & Omit<ComponentProps<"a">, "href" | "children" | "className">;

const VARIANT_CLASS: Record<Variant, string> = {
  solid: "feu",
  outline: "feu feu--outline",
  quiet: "feu feu--quiet",
  text: "link-arrow",
};

export function Feu({ href, children, variant = "solid", icon, external, download, className, transitionTypes, ...rest }: Props) {
  const cls = [VARIANT_CLASS[variant], className ?? ""].filter(Boolean).join(" ");
  const inner = (
    <>
      <span>{children}</span>
      {icon ? <Icon name={icon} /> : null}
      {external ? <span className="sr-only"> (nouvel onglet)</span> : null}
    </>
  );
  if (external || download || href.startsWith("mailto:") || href.endsWith(".pdf")) {
    return (
      <a href={href} className={cls} {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})} {...(download ? { download: true } : {})} {...rest}>
        {inner}
      </a>
    );
  }
  return (
    <Link href={href} className={cls} transitionTypes={transitionTypes} {...rest}>
      {inner}
    </Link>
  );
}
