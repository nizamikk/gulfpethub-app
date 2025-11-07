import { useState, useMemo } from "react";
import { useQuery } from "@tanstack/react-query";
import { useTranslation } from "react-i18next";
import { type Pet } from "@shared/schema";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import PetCard from "@/components/PetCard";
import LocationSelector from "@/components/LocationSelector";

export default function BuySell() {
  const { t } = useTranslation("services");
  
  const PET_TYPES = [
    { id: "all", label: t("buySell.allPets"), value: "" },
    { id: "dog", label: t("buySell.dogs"), value: "dog" },
    { id: "cat", label: t("buySell.cats"), value: "cat" },
    { id: "bird", label: t("buySell.birds"), value: "bird" },
    { id: "rabbit", label: t("buySell.rabbits"), value: "rabbit" },
    { id: "fish", label: t("buySell.fish"), value: "fish" },
    { id: "other", label: t("buySell.other"), value: "other" },
  ];
  const [country, setCountry] = useState("");
  const [city, setCity] = useState("");
  const [selectedType, setSelectedType] = useState("all");

  const queryParams = useMemo(() => {
    const params = new URLSearchParams();
    if (country) params.append("country", country);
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
    setCountry("");
    setCity("");
    setSelectedType("all");
  };

  const hasFilters = country || city || selectedType !== "all";

  return (
    <div className="min-h-screen">
      <div className="bg-gradient-to-b from-primary/5 to-background py-12">
        <div className="max-w-7xl mx-auto px-4">
          <h1 className="text-4xl md:text-5xl font-bold mb-4 text-center">{t("buySell.title")}</h1>
          <p className="text-muted-foreground text-lg text-center mb-8">
            {t("buySell.subtitle")}
          </p>

          <div className="bg-card p-6 rounded-xl shadow-md max-w-3xl mx-auto">
            <LocationSelector
              country={country}
              city={city}
              onCountryChange={setCountry}
              onCityChange={setCity}
            />
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 py-8">
        <div className="mb-8">
          <h2 className="text-lg font-semibold mb-4">{t("buySell.filterTitle")}</h2>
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
            {isLoading ? t("buySell.loading") : t("buySell.resultsCount", { count: pets?.length || 0 })}
          </p>
          {hasFilters && (
            <Button 
              variant="outline" 
              size="sm" 
              onClick={handleClearFilters}
              data-testid="button-clear-filters"
            >
              {t("buySell.clearFilters")}
            </Button>
          )}
        </div>

        {isLoading ? (
          <div className="text-center py-12">
            <p className="text-muted-foreground">{t("buySell.loadingPets")}</p>
          </div>
        ) : pets && pets.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {pets.map((pet) => (
              <PetCard key={pet.id} {...pet} />
            ))}
          </div>
        ) : (
          <div className="text-center py-12">
            <p className="text-muted-foreground">{t("buySell.noResults")}</p>
          </div>
        )}

        <div className="text-center mt-8">
          <Button 
            size="lg" 
            className="bg-teal-600 hover:bg-teal-700 text-white"
            onClick={() => window.location.href = "/submit-pet"}
            data-testid="button-list-pet"
          >
            {t("buySell.postYourPet")}
          </Button>
        </div>
      </div>
    </div>
  );
}
