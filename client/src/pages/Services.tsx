import { useState } from "react";
import BusinessCard from "@/components/BusinessCard";
import LocationSelector from "@/components/LocationSelector";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Store, Stethoscope, Scissors, GraduationCap, Home as HomeIcon, Beef } from "lucide-react";
import petShopImage from "@assets/generated_images/Pet_shop_business_listing_c2d10789.png";
import clinicImage from "@assets/generated_images/Veterinary_clinic_business_listing_41e51666.png";
import groomingImage from "@assets/generated_images/Pet_grooming_business_listing_03e82a28.png";

const categories = [
  { id: "all", label: "All Services", icon: Store },
  { id: "shops", label: "Pet Shops", icon: Store },
  { id: "clinics", label: "Clinics", icon: Stethoscope },
  { id: "grooming", label: "Grooming", icon: Scissors },
  { id: "training", label: "Training", icon: GraduationCap },
  { id: "boarding", label: "Boarding", icon: HomeIcon },
  { id: "cattle", label: "Cattle Care", icon: Beef },
];

const mockBusinesses = [
  {
    name: "Paws & Claws Pet Shop",
    city: "Dubai",
    country: "UAE",
    category: "Pet Shop",
    services: ["Pet Food", "Accessories", "Toys", "Grooming Supplies"],
    whatsapp: "971501234567",
    phone: "+971 4 123 4567",
    email: "info@pawsandclaws.ae",
    rating: 4.8,
    reviewCount: 124,
    image: petShopImage,
  },
  {
    name: "Gulf Veterinary Clinic",
    city: "Muscat",
    country: "Oman",
    category: "Veterinary",
    services: ["Surgery", "Vaccinations", "Check-ups", "Emergency Care", "Dental"],
    whatsapp: "96891234567",
    phone: "+968 9123 4567",
    email: "contact@gulfvet.om",
    rating: 4.9,
    reviewCount: 89,
    image: clinicImage,
  },
  {
    name: "Pampered Paws Grooming",
    city: "Riyadh",
    country: "Saudi Arabia",
    category: "Grooming",
    services: ["Bath & Brush", "Haircut", "Nail Trim", "Spa Treatment"],
    whatsapp: "966501234567",
    phone: "+966 50 123 4567",
    email: "hello@pamperedpaws.sa",
    rating: 4.7,
    reviewCount: 67,
    image: groomingImage,
  },
];

export default function Services() {
  const [selectedCategory, setSelectedCategory] = useState("all");

  return (
    <div className="min-h-screen">
      <div className="bg-gradient-to-b from-primary/5 to-background py-12">
        <div className="max-w-7xl mx-auto px-4">
          <h1 className="text-4xl md:text-5xl font-bold mb-4 text-center">Pet Services Directory</h1>
          <p className="text-muted-foreground text-lg text-center mb-8">
            Find trusted pet services across the Gulf region
          </p>
          
          <div className="bg-card p-6 rounded-xl shadow-md max-w-3xl mx-auto">
            <LocationSelector />
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 py-8">
        <div className="mb-8">
          <h2 className="text-lg font-semibold mb-4">Filter by Category</h2>
          <div className="flex flex-wrap gap-2">
            {categories.map((cat) => (
              <Badge
                key={cat.id}
                variant={selectedCategory === cat.id ? "default" : "outline"}
                className="cursor-pointer px-4 py-2 hover-elevate"
                onClick={() => setSelectedCategory(cat.id)}
                data-testid={`badge-category-${cat.id}`}
              >
                {cat.label}
              </Badge>
            ))}
          </div>
        </div>

        <div className="mb-6 flex items-center justify-between">
          <p className="text-muted-foreground">
            Showing {mockBusinesses.length} results
          </p>
          <Button variant="outline" size="sm" data-testid="button-clear-filters">
            Clear Filters
          </Button>
        </div>

        <div className="flex flex-col gap-6">
          {mockBusinesses.map((business) => (
            <BusinessCard key={business.name} {...business} />
          ))}
        </div>
      </div>
    </div>
  );
}
