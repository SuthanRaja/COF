import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { Search } from "lucide-react";
import { forwardRef } from "react";

type FilterButton = {
  label: string;
  variant?: "default" | "outline" | "ghost" | "blueButton";
  onClick?: () => void;
  isActive?: boolean;
};

type SearchBarProps = {
  placeholder?: string;
  value?: string;
  onChange?: (value: string) => void;
  onSearch?: (value: string) => void;
  filterButtons?: FilterButton[];
  showSearchIcon?: boolean;
  className?: string;
};

export const SearchBar = forwardRef<HTMLDivElement, SearchBarProps>(
  ({ 
    placeholder = "Search...",
    value = "",
    onChange,
    onSearch,
    filterButtons = [],
    showSearchIcon = true,
    className = "",
    ...props 
  }, ref) => {
    const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
      onChange?.(e.target.value);
    };

    const handleKeyPress = (e: React.KeyboardEvent<HTMLInputElement>) => {
      if (e.key === 'Enter') {
        onSearch?.(value);
      }
    };

    return (
      <div ref={ref} className={`flex w-full items-center gap-3 ${className}`} {...props}>
        <div className="relative flex-1">
          {showSearchIcon && (
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-black h-5 w-5" />
          )}
          <Input 
            placeholder={placeholder} 
            className={showSearchIcon ? "pl-10" : ""}
            value={value}
            onChange={handleInputChange}
            onKeyPress={handleKeyPress}
          />
        </div>
        {filterButtons.map((button, index) => (
          <Button 
            key={index}
            variant={button.variant || "outline"}
            onClick={button.onClick}
            
          >
            {button.label}
          </Button>
        ))}
      </div>
    );
  }
);

SearchBar.displayName = "SearchBar";


