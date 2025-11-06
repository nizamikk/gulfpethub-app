import { useState } from "react";
import PetCard from "@/components/PetCard";
import LocationSelector from "@/components/LocationSelector";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Dog, Cat } from "lucide-react";
import goldenImage from "@assets/generated_images/Pet_listing_golden_retriever_e9aeb107.png";
import persianImage from "@assets/generated_images/Pet_listing_Persian_cat_3b671091.png";
import britishImage from "@assets/generated_images/Pet_listing_British_Shorthair_f5eb8792.png";
import labradorImage from "@assets/generated_images/Pet_listing_Labrador_puppy_efead525.png";

const petTypes = [
  { id: "all", label: "All Pets" },
  { id: "dogs", label: "Dogs", icon: Dog },
  { id: "cats", label: "Cats", icon: Cat },
];

const mockPets = [
  {
    name: "Max",
    breed: "Golden Retriever",
    age: "3 months",
    price: "2,500 AED",
    city: "Dubai",
    country: "UAE",
    image: goldenImage,
    whatsapp: "971501234567",
  },
  {
    name: "Luna",
    breed: "Persian Cat",
    age: "2 months",
    price: "1,800 AED",
    city: "Abu Dhabi",
    country: "UAE",
    image: persianImage,
    whatsapp: "971501234568",
  },
  {
    name: "Bella",
    breed: "British Shorthair",
    age: "2 months",
    price: "2,200 AED",
    city: "Doha",
    country: "Qatar",
    image: britishImage,
    whatsapp: "97455123456",
  },
  {
    name: "Charlie",
    breed: "Labrador Retriever",
    age: "4 months",
    price: "2,800 AED",
    city: "Riyadh",
    country: "Saudi Arabia",
    image: labradorImage,
    whatsapp: "966501234567",
  },
];

export default function BuySell() {
  const [selectedType, setSelectedType] = useState("all");

  return (
    <div className="min-h-screen">
      <div className="bg-gradient-to-b from-primary/5 to-background py-12">
        <div className="max-w-7xl mx-auto px-4">
          <h1 className="text-4xl md:text-5xl font-bold mb-4 text-center">Buy & Sell Pets</h1>
          <p className="text-muted-foreground text-lg text-center mb-8">
            Find your perfect companion across the Gulf region
          </p>
          
          <div className="bg-card p-6 rounded-xl shadow-md max-w-3xl mx-auto">
            <LocationSelector />
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 py-8">
        <div className="mb-8">
          <h2 className="text-lg font-semibold mb-4">Filter by Type</h2>
          <div className="flex flex-wrap gap-2">
            {petTypes.map((type) => (
              <Badge
                key={type.id}
                variant={selectedType === type.id ? "default" : "outline"}
                className="cursor-pointer px-4 py-2 hover-elevate"
                onClick={() => setSelectedType(type.id)}
                data-testid={`badge-type-${type.id}`}
              >
                {type.label}
              </Badge>
            ))}
          </div>
        </div>

        <div className="mb-6 flex items-center justify-between flex-wrap gap-4">
          <p className="text-muted-foreground">
            Showing {mockPets.length} pets
          </p>
          <div className="flex gap-2">
            <Button variant="outline" size="sm" data-testid="button-post-ad">
              Post Your Ad
            </Button>
            <Button variant="outline" size="sm" data-testid="button-clear-filters-pets">
              Clear Filters
            </Button>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {mockPets.map((pet) => (
            <PetCard key={pet.name} {...pet} />
          ))}
        </div>
      </div>
    </div>
  );
}
