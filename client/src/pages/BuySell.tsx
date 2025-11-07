import { useState, useMemo } from "react";
import { useQuery } from "@tanstack/react-query";
import { type Pet } from "@shared/schema";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import PetCard from "@/components/PetCard";
import LocationSelector from "@/components/LocationSelector";

const PET_TYPES = [
  { id: "all", label: "All Pets", value: "" },
  { id: "dog", label: "Dogs", value: "dog" },
  { id: "cat", label: "Cats", value: "cat" },
  { id: "bird", label: "Birds", value: "bird" },
  { id: "rabbit", label: "Rabbits", value: "rabbit" },
  { id: "fish", label: "Fish", value: "fish" },
  { id: "other", label: "Other", value: "other" },
];

export default function BuySell() {
  const [country, setCountry] = useState("all");
  const [city, setCity] = useState("");
  const [selectedType, setSelectedType] = useState("all");

  const queryParams = useMemo(() => {
    const params = new URLSearchParams();
    if (country && country !== "all") params.append("country", country);
    if (city) params.append("city", city);
    
    const typeValue = PET_TYPES.find(t => t.id === selectedType)?.value;
    if (typeValue) params.append("type", typeValue);
    
    return params.toString();
  }, [country, city, selectedType]);

  const { data: pets, isLoading } = useQuery<Pet[]>({
    queryKey: ["/api/pets", country, city, selectedType],
    queryFn: async () => {
      const res = await fetch(`/api/pets?${queryParams}`);
      if (!res.ok) throw new Error("Failed to fetch pets");
      return res.json();
    },
  });

  const handleClearFilters = () => {
    setCountry("all");
    setCity("");
    setSelectedType("all");
  };

  const hasFilters = (country && country !== "all") || city || selectedType !== "all";

  return (
    <div className="min-h-screen">
      <div className="bg-gradient-to-b from-primary/5 to-background py-12">
        <div className="max-w-7xl mx-auto px-4">
          <h1 className="text-4xl md:text-5xl font-bold mb-4 text-center">Buy & Sell Pets in the Gulf</h1>
          <p className="text-muted-foreground text-lg text-center mb-8">
            Find your perfect companion or give your pet a loving new home
          </p>

          <div className="bg-card p-6 rounded-xl shadow-md max-w-3xl mx-auto">
            <LocationSelector
              country={country}
              city={city}
              onCountryChange={setCountry}
              onCityChange={setCity}
              showAllCountries={true}
            />
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 py-8">
        <div className="mb-8">
          <h2 className="text-lg font-semibold mb-4">Filter by Pet Type</h2>
          <div className="flex flex-wrap gap-2">
            {PET_TYPES.map((type) => (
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

        <div className="mb-6 flex items-center justify-between">
          <p className="text-muted-foreground">
            {isLoading ? "Loading..." : `Showing ${pets?.length || 0} results`}
          </p>
          {hasFilters && (
            <Button 
              variant="outline" 
              size="sm" 
              onClick={handleClearFilters}
              data-testid="button-clear-filters"
            >
              Clear Filters
            </Button>
          )}
        </div>

        {isLoading ? (
          <div className="text-center py-12">
            <p className="text-muted-foreground">Loading pets...</p>
          </div>
        ) : pets && pets.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {pets.map((pet) => (
              <PetCard key={pet.id} {...pet} />
            ))}
          </div>
        ) : (
          <div className="text-center py-12">
            <p className="text-muted-foreground">No pets found. Try adjusting your filters.</p>
          </div>
        )}

        <div className="text-center mt-8">
          <Button 
            size="lg" 
            className="bg-teal-600 hover:bg-teal-700 text-white"
            onClick={() => window.location.href = "/submit-pet"}
            data-testid="button-list-pet"
          >
            Post Your Pet
          </Button>
        </div>
      </div>
    </div>
  );
}
