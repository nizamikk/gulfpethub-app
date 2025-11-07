import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { MapPin, Star, Phone } from "lucide-react";
import { SiWhatsapp } from "react-icons/si";

interface FeaturedBusinessCardProps {
  name: string;
  city: string;
  category: string[];
  services: string[];
  whatsapp?: string | null;
  phone?: string | null;
  rating?: number | null;
  reviewCount?: number | null;
  image?: string | null;
  onViewDetails: () => void;
}

export default function FeaturedBusinessCard({
  name,
  city,
  category,
  services,
  whatsapp,
  phone,
  rating = 4.5,
  reviewCount = 0,
  image,
  onViewDetails,
}: FeaturedBusinessCardProps) {
  const normalizedCategory = Array.isArray(category) ? category : (category ? [category as any] : []);
  const normalizedServices = Array.isArray(services) ? services : (services ? [services as any] : []);
  const displayCategory = normalizedCategory[0] || "Service";
  
  const renderStars = (rating: number) => {
    return [1, 2, 3, 4, 5].map((star) => (
      <Star
        key={star}
        className={`w-4 h-4 ${
          star <= Math.floor(rating)
            ? "fill-yellow-400 text-yellow-400"
            : star - 0.5 <= rating
            ? "fill-yellow-400/50 text-yellow-400"
            : "fill-none text-muted-foreground"
        }`}
      />
    ));
  };

  return (
    <Card className="overflow-hidden hover-elevate" data-testid={`card-featured-${name.toLowerCase().replace(/\s+/g, '-')}`}>
      {image && (
        <div className="aspect-[4/3] overflow-hidden">
          <img
            src={image}
            alt={name}
            className="w-full h-full object-cover"
          />
        </div>
      )}
      
      <div className="p-4 space-y-3">
        <div className="flex items-start justify-between gap-2">
          <h3 className="font-semibold text-lg leading-tight flex-1">{name}</h3>
          <Badge variant="secondary" className="text-xs bg-teal-50 text-teal-700 dark:bg-teal-950 dark:text-teal-300 flex-shrink-0">
            {displayCategory}
          </Badge>
        </div>

        <div className="flex items-center gap-1 text-sm text-muted-foreground">
          <MapPin className="w-4 h-4 flex-shrink-0" />
          <span>{city}</span>
        </div>

        {rating && rating > 0 && (
          <div className="flex items-center gap-2">
            <div className="flex items-center gap-0.5">
              {renderStars(rating)}
            </div>
            <span className="text-sm font-medium">{rating.toFixed(1)}</span>
            {reviewCount && reviewCount > 0 && (
              <span className="text-sm text-muted-foreground">({reviewCount} reviews)</span>
            )}
          </div>
        )}

        <div className="flex flex-wrap gap-2">
          {normalizedServices.slice(0, 3).map((service, idx) => (
            <span
              key={idx}
              className="text-xs px-2 py-1 rounded bg-muted text-muted-foreground"
            >
              {service}
            </span>
          ))}
          {normalizedServices.length > 3 && (
            <span className="text-xs px-2 py-1 rounded bg-muted text-muted-foreground">
              +{normalizedServices.length - 3} more
            </span>
          )}
        </div>

        <div className="flex items-center justify-between pt-2">
          <div className="flex items-center gap-2">
            {phone && (
              <Button
                size="icon"
                variant="ghost"
                onClick={(e) => {
                  e.stopPropagation();
                  window.open(`tel:${phone}`, '_blank');
                }}
                data-testid={`button-phone-${name.toLowerCase().replace(/\s+/g, '-')}`}
              >
                <Phone className="w-4 h-4" />
              </Button>
            )}
            {whatsapp && (
              <Button
                size="icon"
                variant="ghost"
                onClick={(e) => {
                  e.stopPropagation();
                  window.open(`https://wa.me/${whatsapp.replace(/[^0-9]/g, '')}`, '_blank');
                }}
                data-testid={`button-whatsapp-${name.toLowerCase().replace(/\s+/g, '-')}`}
              >
                <SiWhatsapp className="w-4 h-4" />
              </Button>
            )}
          </div>
          
          <Button
            size="sm"
            className="bg-teal-600 text-white border-teal-600"
            onClick={(e) => {
              e.stopPropagation();
              onViewDetails();
            }}
            data-testid={`button-view-details-${name.toLowerCase().replace(/\s+/g, '-')}`}
          >
            View Details
          </Button>
        </div>
      </div>
    </Card>
  );
}
