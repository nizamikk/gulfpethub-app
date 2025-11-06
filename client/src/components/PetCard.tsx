import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { MapPin } from "lucide-react";

interface PetCardProps {
  name: string;
  breed: string;
  price: string;
  city: string;
  image: string;
  type?: "sale" | "adoption";
}

export default function PetCard({
  name,
  breed,
  price,
  city,
  image,
  type = "sale",
}: PetCardProps) {
  return (
    <Card className="overflow-hidden hover-elevate bg-card" data-testid={`card-pet-${name.toLowerCase().replace(/\s+/g, '-')}`}>
      <div className="relative">
        <img
          src={image}
          alt={name}
          className="w-full aspect-square object-cover"
        />
        <Badge 
          className={`absolute top-3 left-3 ${
            type === "adoption" 
              ? "bg-yellow-500 hover:bg-yellow-500 text-white" 
              : "bg-emerald-600 hover:bg-emerald-600 text-white"
          }`}
        >
          {type === "adoption" ? "Adoption" : "For Sale"}
        </Badge>
      </div>
      
      <div className="p-4 bg-background">
        <h3 className="font-semibold text-lg mb-1" data-testid="text-pet-name">{name}</h3>
        <p className="text-sm text-muted-foreground mb-2">{breed}</p>
        
        <div className="flex items-center gap-1 text-sm text-muted-foreground mb-3">
          <MapPin className="w-4 h-4" />
          <span>{city}</span>
        </div>
        
        <div className="flex items-center justify-between gap-3">
          <div className="font-bold text-lg text-emerald-600">{price}</div>
          <Button
            size="sm"
            className="bg-teal-600 hover:bg-teal-700 text-white"
            data-testid="button-view-pet"
          >
            View
          </Button>
        </div>
      </div>
    </Card>
  );
}
