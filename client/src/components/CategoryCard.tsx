import { Card } from "@/components/ui/card";
import { LucideIcon } from "lucide-react";

interface CategoryCardProps {
  icon: LucideIcon;
  title: string;
  count?: number;
  onClick?: () => void;
}

export default function CategoryCard({ icon: Icon, title, count, onClick }: CategoryCardProps) {
  return (
    <Card
      className="p-6 hover-elevate active-elevate-2 cursor-pointer text-center"
      onClick={onClick}
      data-testid={`card-category-${title.toLowerCase().replace(/\s+/g, '-')}`}
    >
      <div className="flex flex-col items-center gap-3">
        <div className="p-3 bg-primary/10 rounded-full">
          <Icon className="w-8 h-8 text-primary" />
        </div>
        <h3 className="font-semibold text-lg">{title}</h3>
        {count !== undefined && (
          <p className="text-sm text-muted-foreground">{count} listings</p>
        )}
      </div>
    </Card>
  );
}
