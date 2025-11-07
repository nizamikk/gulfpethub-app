import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { MapPin } from "lucide-react";
import { formatPrice } from "@/lib/currencies";
import { Link } from "wouter";
import { useTranslation } from "react-i18next";

interface PetCardProps {
  id: string;
  name: string;
  breed: string | null;
  price: string;
  city: string;
  country: string;
  image: string | null;
  listingType: string;
  linkTo?: string;
}

export default function PetCard({
  id,
  name,
  breed,
  price,
  city,
  country,
  image,
  listingType,
  linkTo,
}: PetCardProps) {
  const { t } = useTranslation("services");
  const isAdoption = listingType === "adoption";
  const imageSrc = image || "/api/placeholder-pet.jpg";
  const displayPrice = formatPrice(price, country);
  const destination = linkTo || `/pet/${id}`;
  
  return (
    <Card className="overflow-hidden hover-elevate bg-card" data-testid={`card-pet-${name.toLowerCase().replace(/\s+/g, '-')}`}>
      <div className="relative">
        <img
          src={imageSrc}
          alt={name}
          className="w-full aspect-square object-cover"
        />
        <Badge 
          className={`absolute top-3 left-3 ${
            isAdoption
              ? "bg-yellow-500 hover:bg-yellow-500 text-white" 
              : "bg-emerald-600 hover:bg-emerald-600 text-white"
          }`}
        >
          {isAdoption ? t("petCard.forAdoption") : t("petCard.forSale")}
        </Badge>
      </div>
      
      <div className="p-4 bg-background">
        <h3 className="font-semibold text-lg mb-1" data-testid="text-pet-name">{name}</h3>
        {breed && <p className="text-sm text-muted-foreground mb-2">{breed}</p>}
        
        <div className="flex items-center gap-1 text-sm text-muted-foreground mb-3">
          <MapPin className="w-4 h-4" />
          <span>{city}, {country}</span>
        </div>
        
        <div className="flex items-center justify-between gap-3">
          <div className="font-bold text-lg text-emerald-600" data-testid="text-price">{displayPrice}</div>
          <Link href={destination}>
            <Button
              size="sm"
              className="bg-teal-600 hover:bg-teal-700 text-white"
              data-testid="button-view-pet"
            >
              {t("petCard.view")}
            </Button>
          </Link>
        </div>
      </div>
    </Card>
  );
}
