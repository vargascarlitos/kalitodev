import { type ComponentProps } from "react";

type ButtonVariant = "primary" | "outline" | "ghost";

interface ButtonProps extends ComponentProps<"a"> {
  variant?: ButtonVariant;
}

const variantClasses: Record<ButtonVariant, string> = {
  primary:
    "bg-primary text-white hover:bg-primary-light shadow-lg shadow-primary/20 hover:shadow-primary/40",
  outline:
    "border border-border text-text-primary hover:border-primary hover:text-primary",
  ghost: "text-text-secondary hover:text-primary",
};

export default function Button({
  variant = "primary",
  className = "",
  children,
  ...props
}: ButtonProps) {
  return (
    <a
      className={`inline-flex items-center justify-center gap-2 rounded-full px-6 py-3 text-sm font-medium transition-all duration-300 ${variantClasses[variant]} ${className}`}
      {...props}
    >
      {children}
    </a>
  );
}
