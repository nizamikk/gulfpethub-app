import { useState, useMemo, useEffect } from "react";
import { useQuery } from "@tanstack/react-query";
import { type Business } from "@shared/schema";
import BusinessCard from "@/components/BusinessCard";
import LocationSelector from "@/components/LocationSelector";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Store, Stethoscope, Scissors, GraduationCap, Home as HomeIcon, Beef } from "lucide-react";
import { useSearch } from "wouter";

const categories = [
  { id: "all", label: "All Services", value: "" },
  { id: "shops", label: "Pet Shops", value: "Pet Shop" },
  { id: "clinics", label: "Veterinary", value: "Veterinary" },
  { id: "grooming", label: "Grooming", value: "Grooming" },
  { id: "training", label: "Training", value: "Training" },
  { id: "boarding", label: "Boarding", value: "Boarding" },
  { id: "cattle", label: "Cattle Care", value: "Cattle Care" },
];

export default function Services() {
  const searchString = useSearch();
  const urlParams = new URLSearchParams(searchString);
  const categoryFromUrl = urlParams.get("category");
  const countryFromUrl = urlParams.get("country");
  const cityFromUrl = urlParams.get("city");
  
  const initialCategory = useMemo(() => {
    if (!categoryFromUrl) return "all";
    const matchingCategory = categories.find(c => c.value === categoryFromUrl);
    return matchingCategory ? matchingCategory.id : "all";
  }, [categoryFromUrl]);

  const [country, setCountry] = useState(countryFromUrl || "all");
  const [city, setCity] = useState(cityFromUrl || "");
  const [selectedCategory, setSelectedCategory] = useState(initialCategory);

  useEffect(() => {
    setSelectedCategory(initialCategory);
  }, [initialCategory]);

  useEffect(() => {
    setCountry(countryFromUrl || "all");
    setCity(cityFromUrl || "");
  }, [countryFromUrl, cityFromUrl]);

  const queryParams = useMemo(() => {
    const params = new URLSearchParams();
    if (country && country !== "all") params.append("country", country);
    if (city) params.append("city", city);
    
    const categoryValue = categories.find(c => c.id === selectedCategory)?.value;
    if (categoryValue) params.append("category", categoryValue);
    
    return params.toString();
  }, [country, city, selectedCategory]);

  const { data: businesses, isLoading } = useQuery<Business[]>({
    queryKey: ["/api/businesses", country, city, selectedCategory],
    queryFn: async () => {
      const res = await fetch(`/api/businesses?${queryParams}`);
      if (!res.ok) throw new Error("Failed to fetch businesses");
      return res.json();
    },
  });

  const handleClearFilters = () => {
    setCountry("all");
    setCity("");
    setSelectedCategory("all");
  };

  const hasFilters = (country && country !== "all") || city || selectedCategory !== "all";

  return (
    <div className="min-h-screen">
      <div className="bg-gradient-to-b from-primary/5 to-background py-12">
        <div className="max-w-7xl mx-auto px-4">
          <h1 className="text-4xl md:text-5xl font-bold mb-4 text-center">Pet Services Directory</h1>
          <p className="text-muted-foreground text-lg text-center mb-8">
            Find trusted pet services across the Gulf region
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
            {isLoading ? "Loading..." : `Showing ${businesses?.length || 0} results`}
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
            <p className="text-muted-foreground">Loading businesses...</p>
          </div>
        ) : businesses && businesses.length > 0 ? (
          <div className="flex flex-col gap-6">
            {businesses.map((business) => (
              <BusinessCard key={business.id} {...business} />
            ))}
          </div>
        ) : (
          <div className="text-center py-12">
            <p className="text-muted-foreground">No businesses found. Try adjusting your filters.</p>
          </div>
        )}
      </div>
    </div>
  );
}
