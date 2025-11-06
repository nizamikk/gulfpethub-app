import { Button } from "@/components/ui/button";
import PetCard from "@/components/PetCard";
import goldenImage from "@assets/generated_images/Pet_listing_golden_retriever_e9aeb107.png";
import persianImage from "@assets/generated_images/Pet_listing_Persian_cat_3b671091.png";
import labradorImage from "@assets/generated_images/Pet_listing_Labrador_puppy_efead525.png";

const mockPets = [
  {
    name: "Luna",
    breed: "Persian Cat",
    price: "150 OMR",
    city: "Muscat",
    image: persianImage,
    type: "sale" as const,
  },
  {
    name: "Max",
    breed: "Golden Retriever",
    price: "Free",
    city: "Salalah",
    image: goldenImage,
    type: "adoption" as const,
  },
  {
    name: "Coco",
    breed: "African Grey Parrot",
    price: "800 OMR",
    city: "Muscat",
    image: persianImage,
    type: "sale" as const,
  },
  {
    name: "Bella",
    breed: "Holland Lop Rabbit",
    price: "50 OMR",
    city: "Sohar",
    image: labradorImage,
    type: "sale" as const,
  },
];

export default function BuySell() {
  return (
    <div className="min-h-screen py-16">
      <div className="max-w-7xl mx-auto px-4">
        <div className="text-center mb-12">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">Buy & Sell Pets in the Gulf</h1>
          <p className="text-muted-foreground text-lg">
            Find your perfect companion or give your pet a loving new home
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          {mockPets.map((pet) => (
            <PetCard key={pet.name} {...pet} />
          ))}
        </div>

        <div className="text-center">
          <Button size="lg" className="bg-teal-600 hover:bg-teal-700 text-white mb-4" data-testid="button-view-all-pets">
            View All Pets
          </Button>
          <p className="text-muted-foreground text-sm">
            Over 50+ pets available for sale and adoption across the Gulf region
          </p>
        </div>
      </div>
    </div>
  );
}
