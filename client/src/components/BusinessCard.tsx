import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { MapPin, Mail, Phone, Star, Map, Facebook, Instagram, Twitter, Youtube } from "lucide-react";
import { SiWhatsapp } from "react-icons/si";
import { useTranslation } from "react-i18next";

interface BusinessCardProps {
  name: string;
  city: string;
  country: string;
  category: string[];
  services: string[];
  address?: string | null;
  whatsapp?: string | null;
  phone?: string | null;
  email?: string | null;
  facebook?: string | null;
  instagram?: string | null;
  twitter?: string | null;
  youtube?: string | null;
  googleMapUrl?: string | null;
  googleMapRating?: number | null;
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
  address,
  whatsapp,
  phone,
  email,
  facebook,
  instagram,
  twitter,
  youtube,
  googleMapUrl,
  googleMapRating,
  rating = 4.5,
  reviewCount = 0,
  image,
}: BusinessCardProps) {
  const { t } = useTranslation("services");
  
  // Normalize category to always be an array
  const normalizedCategory = Array.isArray(category) ? category : (category ? [category as any] : []);
  const normalizedServices = Array.isArray(services) ? services : (services ? [services as any] : []);
  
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
                <div className="flex items-start gap-2 mb-2 flex-wrap">
                  <h3 className="text-xl font-semibold" data-testid="text-business-name">{name}</h3>
                  {normalizedCategory.map((cat) => (
                    <Badge key={cat} variant="secondary">{cat}</Badge>
                  ))}
                </div>
                
                <div className="flex items-center gap-4 text-sm text-muted-foreground mb-3 flex-wrap">
                  <div className="flex items-center gap-1">
                    <MapPin className="w-4 h-4" />
                    <span>{address ? `${address}, ${city}, ${country}` : `${city}, ${country}`}</span>
                  </div>
                  {rating && rating > 0 && (
                    <div className="flex items-center gap-1">
                      <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                      <span className="font-medium text-foreground">{rating}</span>
                      {reviewCount && reviewCount > 0 && <span>{t("businessCard.reviewsCount", { count: reviewCount })}</span>}
                    </div>
                  )}
                  {googleMapRating && googleMapRating > 0 && (
                    <div className="flex items-center gap-1">
                      <Map className="w-4 h-4" />
                      <div className="flex items-center gap-0.5">
                        {[1, 2, 3, 4, 5].map((star) => (
                          <Star
                            key={star}
                            className={`w-3.5 h-3.5 ${
                              star <= Math.floor(googleMapRating)
                                ? "fill-yellow-400 text-yellow-400"
                                : star - 0.5 <= googleMapRating
                                ? "fill-yellow-400/50 text-yellow-400"
                                : "fill-none text-muted-foreground"
                            }`}
                          />
                        ))}
                        <span className="ml-1 text-sm font-medium text-foreground">
                          {googleMapRating.toFixed(1)}
                        </span>
                      </div>
                    </div>
                  )}
                </div>

                <div className="flex flex-wrap gap-2 mb-4">
                  {normalizedServices.slice(0, 4).map((service, idx) => (
                    <Badge key={idx} variant="outline" className="text-xs">
                      {service}
                    </Badge>
                  ))}
                  {normalizedServices.length > 4 && (
                    <Badge variant="outline" className="text-xs">
                      {t("businessCard.additionalServices", { count: normalizedServices.length - 4 })}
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
                  onClick={() => window.open(`https://wa.me/${whatsapp.replace(/[^0-9]/g, '')}`, '_blank')}
                  data-testid="button-whatsapp"
                >
                  <SiWhatsapp className="w-4 h-4 mr-2" />
                  {t("businessCard.whatsapp")}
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
                  {t("businessCard.call")}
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
                  {t("businessCard.email")}
                </Button>
              )}
              {googleMapUrl && (
                <Button
                  size="sm"
                  variant="outline"
                  onClick={() => window.open(googleMapUrl, '_blank')}
                  data-testid="button-map"
                >
                  <Map className="w-4 h-4 mr-2" />
                  {t("businessCard.map")}
                </Button>
              )}
              {facebook && (
                <Button
                  size="sm"
                  variant="ghost"
                  onClick={() => window.open(facebook, '_blank')}
                  data-testid="button-facebook"
                >
                  <Facebook className="w-4 h-4 text-[#1877F2]" />
                </Button>
              )}
              {instagram && (
                <Button
                  size="sm"
                  variant="ghost"
                  onClick={() => {
                    const url = instagram.startsWith('@') 
                      ? `https://instagram.com/${instagram.slice(1)}`
                      : instagram.startsWith('http') 
                        ? instagram 
                        : `https://instagram.com/${instagram}`;
                    window.open(url, '_blank');
                  }}
                  data-testid="button-instagram"
                >
                  <Instagram className="w-4 h-4 text-[#E4405F]" />
                </Button>
              )}
              {twitter && (
                <Button
                  size="sm"
                  variant="ghost"
                  onClick={() => {
                    const url = twitter.startsWith('@') 
                      ? `https://x.com/${twitter.slice(1)}`
                      : twitter.startsWith('http') 
                        ? twitter 
                        : `https://x.com/${twitter}`;
                    window.open(url, '_blank');
                  }}
                  data-testid="button-twitter"
                >
                  <Twitter className="w-4 h-4 text-[#000000] dark:text-white" />
                </Button>
              )}
              {youtube && (
                <Button
                  size="sm"
                  variant="ghost"
                  onClick={() => window.open(youtube, '_blank')}
                  data-testid="button-youtube"
                >
                  <Youtube className="w-4 h-4 text-[#FF0000]" />
                </Button>
              )}
            </div>
          </div>
        </div>
      </div>
    </Card>
  );
}
