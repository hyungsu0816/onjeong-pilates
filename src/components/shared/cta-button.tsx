import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Button, type ButtonProps } from "@/components/ui/button";

interface CtaButtonProps extends Omit<ButtonProps, "asChild"> {
  href: string;
  children: React.ReactNode;
  withIcon?: boolean;
}

/** 사이트 전역에서 재사용하는 예약/전화 CTA */
export function CtaButton({
  href,
  children,
  withIcon = true,
  ...props
}: CtaButtonProps) {
  const external = href.startsWith("tel:") || href.startsWith("http");
  const newTab = href.startsWith("http");
  return (
    <Button asChild {...props}>
      {external ? (
        <a
          href={href}
          {...(newTab ? { target: "_blank", rel: "noopener noreferrer" } : {})}
        >
          {children}
          {withIcon && <ArrowRight aria-hidden />}
        </a>
      ) : (
        <Link href={href}>
          {children}
          {withIcon && <ArrowRight aria-hidden />}
        </Link>
      )}
    </Button>
  );
}
