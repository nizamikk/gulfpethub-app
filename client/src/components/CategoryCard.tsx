import { Card } from "@/components/ui/card";
import { LucideIcon, ArrowRight } from "lucide-react";

interface CategoryCardProps {
  icon: LucideIcon;
  title: string;
  count?: number;
  description?: string;
  onClick?: () => void;
}

export default function CategoryCard({ icon: Icon, title, count, description, onClick }: CategoryCardProps) {
  return (
    <Card
      className="p-6 hover-elevate active-elevate-2 cursor-pointer"
      onClick={onClick}
      data-testid={`card-category-${title.toLowerCase().replace(/\s+/g, '-')}`}
    >
      <div className="flex flex-col gap-4">
        <div className="flex items-start gap-4">
          <div className="p-3 bg-primary/10 rounded-lg flex-shrink-0">
            <Icon className="w-6 h-6 text-primary" />
          </div>
          <div className="flex-1 min-w-0">
            <h3 className="font-semibold text-lg mb-1">{title}</h3>
            {count !== undefined && (
              <p className="text-sm text-muted-foreground">{count} businesses</p>
            )}
          </div>
        </div>
        
        {description && (
          <p className="text-sm text-muted-foreground leading-relaxed">
            {description}
          </p>
        )}
        
        <button 
          className="text-sm text-teal-600 dark:text-teal-400 font-medium flex items-center gap-1 hover:gap-2 transition-all w-fit"
          onClick={(e) => {
            e.stopPropagation();
            onClick?.();
          }}
          data-testid={`button-view-all-${title.toLowerCase().replace(/\s+/g, '-')}`}
        >
          View All <ArrowRight className="w-4 h-4" />
        </button>
      </div>
    </Card>
  );
}
