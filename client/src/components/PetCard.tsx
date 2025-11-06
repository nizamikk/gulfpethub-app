import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { MapPin, Heart } from "lucide-react";
import { SiWhatsapp } from "react-icons/si";
import { useState } from "react";

interface PetCardProps {
  name: string;
  breed: string;
  age: string;
  price: string;
  city: string;
  country: string;
  image: string;
  whatsapp?: string;
}

export default function PetCard({
  name,
  breed,
  age,
  price,
  city,
  country,
  image,
  whatsapp,
}: PetCardProps) {
  const [isFavorited, setIsFavorited] = useState(false);

  return (
    <Card className="overflow-hidden hover-elevate" data-testid={`card-pet-${name.toLowerCase().replace(/\s+/g, '-')}`}>
      <div className="relative">
        <img
          src={image}
          alt={name}
          className="w-full aspect-square object-cover"
        />
        <button
          className={`absolute top-3 right-3 p-2 rounded-full ${
            isFavorited ? 'bg-primary' : 'bg-background/80 backdrop-blur-sm'
          } hover-elevate active-elevate-2`}
          onClick={() => setIsFavorited(!isFavorited)}
          data-testid="button-favorite"
        >
          <Heart
            className={`w-5 h-5 ${
              isFavorited ? 'fill-white text-white' : 'text-foreground'
            }`}
          />
        </button>
      </div>
      
      <div className="p-4">
        <h3 className="font-semibold text-lg mb-1" data-testid="text-pet-name">{name}</h3>
        <p className="text-sm text-muted-foreground mb-3">{breed}</p>
        
        <div className="flex flex-wrap gap-2 mb-3">
          <Badge variant="secondary">{age}</Badge>
          <div className="flex items-center gap-1 text-sm text-muted-foreground">
            <MapPin className="w-3 h-3" />
            <span>{city}, {country}</span>
          </div>
        </div>
        
        <div className="flex items-center justify-between gap-3">
          <div className="font-bold text-xl text-primary">{price}</div>
          {whatsapp && (
            <Button
              size="sm"
              className="bg-whatsapp hover:bg-whatsapp/90 text-white"
              onClick={() => window.open(`https://wa.me/${whatsapp}`, '_blank')}
              data-testid="button-contact-seller"
            >
              <SiWhatsapp className="w-4 h-4 mr-1" />
              Contact
            </Button>
          )}
        </div>
      </div>
    </Card>
  );
}
