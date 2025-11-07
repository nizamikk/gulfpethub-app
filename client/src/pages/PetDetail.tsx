import { useRoute } from "wouter";
import { useQuery } from "@tanstack/react-query";
import { type Pet } from "@shared/schema";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { MapPin, Phone, Mail, ArrowLeft } from "lucide-react";
import { SiWhatsapp } from "react-icons/si";
import { formatPrice } from "@/lib/currencies";
import { Link } from "wouter";

export default function PetDetail() {
  const [, params] = useRoute("/pet/:id");
  const petId = params?.id;

  const { data: pet, isLoading } = useQuery<Pet>({
    queryKey: ["/api/pets", petId],
    enabled: !!petId,
  });

  if (isLoading) {
    return (
      <div className="container mx-auto px-4 py-12">
        <p className="text-center text-muted-foreground">Loading pet details...</p>
      </div>
    );
  }

  if (!pet) {
    return (
      <div className="container mx-auto px-4 py-12">
        <p className="text-center text-muted-foreground">Pet not found</p>
        <div className="text-center mt-4">
          <Link href="/buy-sell">
            <Button variant="outline" data-testid="button-back-to-listings">
              <ArrowLeft className="w-4 h-4 mr-2" />
              Back to Listings
            </Button>
          </Link>
        </div>
      </div>
    );
  }

  const isAdoption = pet.listingType === "adoption";
  const imageSrc = pet.image || "/api/placeholder-pet.jpg";
  const displayPrice = formatPrice(pet.price, pet.country);

  const handleWhatsAppClick = () => {
    if (pet.contactWhatsapp) {
      const message = encodeURIComponent(`Hi, I'm interested in ${pet.name}`);
      window.open(`https://wa.me/${pet.contactWhatsapp.replace(/[^0-9]/g, '')}?text=${message}`, '_blank');
    }
  };

  const handlePhoneClick = () => {
    if (pet.contactPhone) {
      window.location.href = `tel:${pet.contactPhone}`;
    }
  };

  const handleEmailClick = () => {
    if (pet.contactEmail) {
      window.location.href = `mailto:${pet.contactEmail}?subject=Inquiry about ${pet.name}`;
    }
  };

  return (
    <div className="bg-gradient-to-b from-teal-50 to-white dark:from-gray-900 dark:to-gray-800 min-h-screen py-12">
      <div className="container mx-auto px-4">
        <div className="mb-6">
          <Link href="/buy-sell">
            <Button variant="outline" data-testid="button-back-to-listings">
              <ArrowLeft className="w-4 h-4 mr-2" />
              Back to Listings
            </Button>
          </Link>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <div>
            <Card className="overflow-hidden">
              <div className="relative">
                <img
                  src={imageSrc}
                  alt={pet.name}
                  className="w-full aspect-square object-cover"
                  data-testid="img-pet"
                />
                <Badge 
                  className={`absolute top-4 left-4 ${
                    isAdoption
                      ? "bg-yellow-500 hover:bg-yellow-500 text-white" 
                      : "bg-emerald-600 hover:bg-emerald-600 text-white"
                  }`}
                  data-testid="badge-listing-type"
                >
                  {isAdoption ? "Adoption" : "For Sale"}
                </Badge>
              </div>
            </Card>
          </div>

          <div className="space-y-6">
            <div>
              <h1 className="text-4xl font-bold mb-2" data-testid="text-pet-name">{pet.name}</h1>
              {pet.breed && (
                <p className="text-xl text-muted-foreground mb-4" data-testid="text-pet-breed">
                  {pet.breed}
                </p>
              )}
              <div className="flex items-center gap-2 text-muted-foreground mb-4">
                <MapPin className="w-5 h-5" />
                <span data-testid="text-location">{pet.city}, {pet.country}</span>
              </div>
            </div>

            <Card className="p-6">
              <h2 className="text-xl font-semibold mb-4">Pet Details</h2>
              <div className="space-y-3">
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Type:</span>
                  <span className="font-medium capitalize" data-testid="text-pet-type">{pet.type}</span>
                </div>
                {pet.age && (
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Age:</span>
                    <span className="font-medium" data-testid="text-pet-age">{pet.age}</span>
                  </div>
                )}
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Price:</span>
                  <span className="font-bold text-emerald-600 text-lg" data-testid="text-price">
                    {displayPrice}
                  </span>
                </div>
              </div>
            </Card>

            <Card className="p-6">
              <h2 className="text-xl font-semibold mb-4">Contact Information</h2>
              <div className="space-y-3">
                {pet.contactWhatsapp && (
                  <Button
                    className="w-full bg-green-600 hover:bg-green-700 text-white justify-start"
                    onClick={handleWhatsAppClick}
                    data-testid="button-whatsapp"
                  >
                    <SiWhatsapp className="w-5 h-5 mr-3" />
                    WhatsApp: {pet.contactWhatsapp}
                  </Button>
                )}
                {pet.contactPhone && (
                  <Button
                    variant="outline"
                    className="w-full justify-start"
                    onClick={handlePhoneClick}
                    data-testid="button-phone"
                  >
                    <Phone className="w-5 h-5 mr-3" />
                    {pet.contactPhone}
                  </Button>
                )}
                {pet.contactEmail && (
                  <Button
                    variant="outline"
                    className="w-full justify-start"
                    onClick={handleEmailClick}
                    data-testid="button-email"
                  >
                    <Mail className="w-5 h-5 mr-3" />
                    {pet.contactEmail}
                  </Button>
                )}
              </div>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}
