import { forwardRef } from "react";
import { Link } from "react-router";
import { cn } from "../../lib/utils.jsx";

const variantStyles = {
  primary:
    "bg-[#22C55E] text-[#090B0A] border border-[#22C55E] hover:bg-[#16A34A] hover:border-[#16A34A] font-semibold",
  secondary:
    "bg-[#111613] text-[#F5F5F5] border border-[#26332B] hover:bg-[#171D19] hover:border-[#22C55E]/50 font-medium",
  ghost:
    "bg-transparent text-[#A1A1AA] border border-transparent hover:text-[#F5F5F5] hover:bg-[#171D19] font-medium",
  danger:
    "bg-[#EF4444]/15 text-[#EF4444] border border-[#EF4444]/40 hover:bg-[#EF4444] hover:text-[#F5F5F5] font-semibold",
  outline:
    "bg-transparent text-[#F5F5F5] border border-[#26332B] hover:border-[#22C55E] hover:text-[#22C55E] font-medium",
};

const sizeStyles = {
  sm: "min-h-9 px-3.5 py-1.5 text-xs rounded-lg gap-1.5",
  md: "min-h-[44px] px-4 py-2.5 text-sm rounded-xl gap-2",
  lg: "min-h-12 px-5 py-3 text-sm rounded-xl gap-2.5",
};

const Button = forwardRef(function Button(
  {
    children,
    variant = "primary",
    size = "md",
    loading = false,
    disabled = false,
    to,
    href,
    type = "button",
    className = "",
    icon,
    trailingIcon,
    ...props
  },
  ref
) {
  const classes = cn(
    "hl-primary-action inline-flex items-center justify-center whitespace-nowrap cursor-pointer disabled:cursor-not-allowed disabled:opacity-55",
    variantStyles[variant] || variantStyles.primary,
    sizeStyles[size] || sizeStyles.md,
    className
  );

  const content = (
    <>
      {loading ? (
        <span
          className="h-4 w-4 animate-spin rounded-full border-2 border-current border-t-transparent"
          aria-hidden="true"
        />
      ) : (
        icon && <span className="inline-flex shrink-0 items-center">{icon}</span>
      )}
      <span>{children}</span>
      {!loading && trailingIcon && (
        <span className="hl-arrow inline-flex shrink-0 items-center">{trailingIcon}</span>
      )}
    </>
  );

  if (to) {
    return (
      <Link ref={ref} to={to} className={classes} {...props}>
        {content}
      </Link>
    );
  }

  if (href) {
    return (
      <a ref={ref} href={href} className={classes} {...props}>
        {content}
      </a>
    );
  }

  return (
    <button
      ref={ref}
      type={type}
      disabled={disabled || loading}
      className={classes}
      {...props}
    >
      {content}
    </button>
  );
});

export default Button;
