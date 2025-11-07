import { useState } from "react";
import { Search } from "lucide-react";
import { Button } from "@/components/ui/button";
import LocationSelector from "@/components/LocationSelector";
import { useTranslation } from "react-i18next";
import heroImage from "@assets/generated_images/Hero_section_background_image_b88539b0.png";
import { useLocation } from "wouter";

export default function Hero() {
  const [country, setCountry] = useState("");
  const [city, setCity] = useState("");
  const [, navigate] = useLocation();
  const { t } = useTranslation("home");

  const handleSearch = () => {
    if (country) {
      const params = new URLSearchParams();
      params.set("country", country);
      if (city) params.set("city", city);
      navigate(`/services?${params.toString()}`);
    }
  };

  return (
    <div className="relative bg-gradient-to-b from-primary/10 to-background overflow-hidden">
      <div
        className="absolute inset-0 z-0"
        style={{
          backgroundImage: `linear-gradient(to bottom, rgba(0, 0, 0, 0.4), rgba(0, 0, 0, 0.6)), url(${heroImage})`,
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      />
      
      <div className="relative z-10 max-w-7xl mx-auto px-4 py-16 md:py-24">
        <div className="text-center max-w-3xl mx-auto">
          <h1 className="text-4xl md:text-6xl font-bold mb-6 text-white">
            {t("hero.title")}
          </h1>
          <p className="text-lg md:text-xl mb-8 text-white/90">
            {t("hero.subtitle")}
          </p>

          <div className="bg-background/95 backdrop-blur-sm p-6 rounded-xl shadow-xl max-w-2xl mx-auto">
            <div className="flex flex-col gap-4">
              <LocationSelector 
                country={country}
                city={city}
                onCountryChange={setCountry}
                onCityChange={setCity}
              />
              
              <Button 
                size="lg" 
                className="w-full" 
                data-testid="button-search"
                onClick={handleSearch}
                disabled={!country}
              >
                <Search className="w-5 h-5 mr-2" />
                {t("hero.searchButton")}
              </Button>
            </div>
          </div>

          <div className="mt-8 flex flex-wrap gap-3 justify-center">
            {[
              t("categories.petShop.title"),
              t("categories.veterinary.title"),
              t("categories.grooming.title"),
              t("categories.training.title"),
              t("categories.boarding.title"),
              t("categories.cattleCare.title")
            ].map((category) => (
              <Button
                key={category}
                variant="outline"
                size="sm"
                className="bg-background/80 backdrop-blur-sm border-white/20 text-foreground hover:bg-background"
                data-testid={`button-category-${category.toLowerCase().replace(/\s+/g, '-')}`}
              >
                {category}
              </Button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
