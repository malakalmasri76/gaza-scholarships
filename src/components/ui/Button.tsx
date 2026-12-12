export const buttonBase =
  "inline-flex min-h-11 cursor-pointer items-center justify-center gap-2 rounded-xl px-4 text-small font-semibold focus-visible:outline-2 focus-visible:outline-offset-2 disabled:cursor-not-allowed disabled:bg-[#e8ece5] disabled:text-muted";

export const buttonVariants = {
  primary: "bg-pine text-white hover:bg-forest",
  secondary: "border border-line bg-white text-pine hover:bg-mist",
  accent: "bg-lime text-forest hover:bg-[#e7f6b8]",
} as const;

export type ButtonVariant = keyof typeof buttonVariants;

// للروابط اللي شكلها زر: <Link className={buttonClass("primary")}>
export const buttonClass = (variant: ButtonVariant = "primary") =>
  `${buttonBase} ${buttonVariants[variant]}`;

export function Button({
  variant = "primary",
  className = "",
  ...props
}: React.ButtonHTMLAttributes<HTMLButtonElement> & { variant?: ButtonVariant }) {
  return <button type="button" className={`${buttonClass(variant)} ${className}`} {...props} />;
}