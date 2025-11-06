import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { MapPin, Mail, Phone, Star, Map } from "lucide-react";
import { SiWhatsapp } from "react-icons/si";

interface BusinessCardProps {
  name: string;
  city: string;
  country: string;
  category: string;
  services: string[];
  whatsapp?: string | null;
  phone?: string | null;
  email?: string | null;
  rating?: number | null;
  reviewCount?: number | null;
  image?: string | null;
}

export default function BusinessCard({
  name,
  city,
  country,
  category,
  services,
  whatsapp,
  phone,
  email,
  rating = 4.5,
  reviewCount = 0,
  image,
}: BusinessCardProps) {
  return (
    <Card className="overflow-hidden hover-elevate" data-testid={`card-business-${name.toLowerCase().replace(/\s+/g, '-')}`}>
      <div className="flex flex-col md:flex-row">
        {image && (
          <div className="md:w-48 h-48 md:h-auto flex-shrink-0">
            <img
              src={image}
              alt={name}
              className="w-full h-full object-cover"
            />
          </div>
        )}
        
        <div className="flex-1 p-6">
          <div className="flex flex-col gap-4">
            <div className="flex items-start justify-between gap-4 flex-wrap">
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2 mb-2">
                  <h3 className="text-xl font-semibold truncate" data-testid="text-business-name">{name}</h3>
                  <Badge variant="secondary">{category}</Badge>
                </div>
                
                <div className="flex items-center gap-4 text-sm text-muted-foreground mb-3">
                  <div className="flex items-center gap-1">
                    <MapPin className="w-4 h-4" />
                    <span>{city}, {country}</span>
                  </div>
                  {rating && rating > 0 && (
                    <div className="flex items-center gap-1">
                      <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                      <span className="font-medium text-foreground">{rating}</span>
                      {reviewCount && reviewCount > 0 && <span>({reviewCount})</span>}
                    </div>
                  )}
                </div>

                <div className="flex flex-wrap gap-2 mb-4">
                  {services.slice(0, 4).map((service, idx) => (
                    <Badge key={idx} variant="outline" className="text-xs">
                      {service}
                    </Badge>
                  ))}
                  {services.length > 4 && (
                    <Badge variant="outline" className="text-xs">
                      +{services.length - 4} more
                    </Badge>
                  )}
                </div>
              </div>
            </div>

            <div className="flex flex-wrap gap-2">
              {whatsapp && (
                <Button
                  size="sm"
                  className="bg-whatsapp hover:bg-whatsapp/90 text-white"
                  onClick={() => window.open(`https://wa.me/${whatsapp}`, '_blank')}
                  data-testid="button-whatsapp"
                >
                  <SiWhatsapp className="w-4 h-4 mr-2" />
                  WhatsApp
                </Button>
              )}
              {phone && (
                <Button
                  size="sm"
                  variant="outline"
                  onClick={() => window.open(`tel:${phone}`, '_blank')}
                  data-testid="button-phone"
                >
                  <Phone className="w-4 h-4 mr-2" />
                  Call
                </Button>
              )}
              {email && (
                <Button
                  size="sm"
                  variant="outline"
                  onClick={() => window.open(`mailto:${email}`, '_blank')}
                  data-testid="button-email"
                >
                  <Mail className="w-4 h-4 mr-2" />
                  Email
                </Button>
              )}
              <Button
                size="sm"
                variant="outline"
                onClick={() => console.log('View on map')}
                data-testid="button-map"
              >
                <Map className="w-4 h-4 mr-2" />
                Map
              </Button>
            </div>
          </div>
        </div>
      </div>
    </Card>
  );
}
