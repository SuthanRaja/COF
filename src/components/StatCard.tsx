import type { LucideIcon } from "lucide-react";
import { forwardRef } from "react";

type StatCardProps = {
  title: string;
  value: string | number;
  accentColor?: string;
  Icon?: LucideIcon;
  subtitle?: string;
  onClick?: () => void;
  className?: string;
  valueSize?: "sm" | "md" | "lg" | "xl";
  showIcon?: boolean;
  iconColor?: string;
};

export const StatCard = forwardRef<HTMLDivElement, StatCardProps>(
  ({ 
    title, 
    value, 
    accentColor, 
    Icon, 
    subtitle,
    onClick,
    className = "",
    valueSize = "xl",
    showIcon = true,
    iconColor,
    ...props 
  }, ref) => {
    const valueSizeClasses = {
      sm: "text-2xl",
      md: "text-3xl", 
      lg: "text-4xl",
      xl: "text-4xl"
    };

    const iconColorClass = iconColor || "text-slate-900";

    return (
      <div 
        ref={ref}
        className={`rounded-xl border border-slate-200 p-6 shadow-sm transition-colors bg-[#F9F9F9] ${
          onClick ? "cursor-pointer hover:shadow-md hover:border-slate-300" : ""
        } ${className}`}
        onClick={onClick}
        {...props}
      >
        <div className="flex items-center justify-between">
          <p className="text-lg font-semibold text-slate-900">{title}</p>
          {showIcon && Icon ? (  
            <Icon className={`h-5 w-5 ${iconColorClass}`} />
          ) : showIcon ? (
            <span className="h-5 w-5" />
          ) : null}
        </div>
        <div className="mt-6">
          <p 
            className={`font-bold ${valueSizeClasses[valueSize]}`} 
            style={{ color: accentColor }}
          >
            {value}
          </p>
          {subtitle && (
            <p className="mt-2 text-sm text-slate-600">{subtitle}</p>
          )}
        </div>
      </div>
    );
  }
);

StatCard.displayName = "StatCard";


