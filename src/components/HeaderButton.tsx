import { Button } from "./ui/button";
import type { LucideIcon } from "lucide-react";
import { forwardRef } from "react";

type HeaderButtonProps = {
  label: string;
  icon: LucideIcon;
  size?: "sm" | "md" | "lg";
  variant?: "default" | "outline" | "ghost" | "blueButton";
  className?: string;
  onClick?: () => void;
  disabled?: boolean;
};

export const HeaderButton = forwardRef<HTMLButtonElement, HeaderButtonProps>(
  ({ 
    label, 
    icon: Icon, 
    size = "md", 
    variant = "outline",
    className = "",
    onClick,
    disabled = false,
    ...props 
  }, ref) => {
    return (
      <Button 
        ref={ref}
        size={size} 
        variant={variant}
        className={`rounded ${className}`}
        onClick={onClick}
        disabled={disabled}
        {...props}
      >
        <Icon className="h-4 w-4" />
        <span>{label}</span>
      </Button>
    );
  }
);

HeaderButton.displayName = "HeaderButton";


