import type { Link } from "@/content/site";

const base =
  "inline-flex items-center gap-[10px] rounded-full text-[15px] font-semibold no-underline transition-transform duration-[250ms] ease-[ease] hover:-translate-y-[3px]";
const tones = {
  solid: "bg-ink text-paper",
  ghost: "bg-transparent text-ink shadow-[inset_0_0_0_2px_theme(colors.ink)]",
};
const sizes = { md: "min-h-[46px] px-[22px]", sm: "min-h-[44px] px-5" };

type ButtonLinkProps = {
  link: Link;
  tone?: keyof typeof tones;
  size?: keyof typeof sizes;
};

export function ButtonLink({ link, tone = "solid", size = "md" }: ButtonLinkProps) {
  return (
    <a href={link.href} className={`${base} ${tones[tone]} ${sizes[size]}`}>
      {link.label}
    </a>
  );
}
