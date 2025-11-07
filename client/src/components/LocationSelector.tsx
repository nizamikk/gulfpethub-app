import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { MapPin } from "lucide-react";

const GCC_LOCATIONS = {
  Oman: ['Muscat', 'Salalah', 'Sohar', 'Nizwa', 'Sur'],
  UAE: ['Dubai', 'Abu Dhabi', 'Sharjah', 'Ajman', 'Ras Al Khaimah', 'Fujairah'],
  'Saudi Arabia': ['Riyadh', 'Jeddah', 'Dammam', 'Mecca', 'Medina', 'Khobar'],
  Qatar: ['Doha', 'Al Wakrah', 'Al Khor', 'Al Rayyan'],
  Kuwait: ['Kuwait City', 'Hawalli', 'Salmiya', 'Jahra', 'Ahmadi'],
  Bahrain: ['Manama', 'Muharraq', 'Riffa', 'Hamad Town'],
};

interface LocationSelectorProps {
  country: string;
  city: string;
  onCountryChange: (country: string) => void;
  onCityChange: (city: string) => void;
  showAllCountries?: boolean;
}

export default function LocationSelector({ 
  country, 
  city, 
  onCountryChange, 
  onCityChange,
  showAllCountries = false
}: LocationSelectorProps) {
  const handleCountryChange = (value: string) => {
    onCountryChange(value);
    onCityChange("");
  };

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
      <div className="relative">
        <Select value={country} onValueChange={handleCountryChange}>
          <SelectTrigger className="h-12" data-testid="select-country">
            <MapPin className="w-4 h-4 mr-2 text-muted-foreground" />
            <SelectValue placeholder="Select Country" />
          </SelectTrigger>
          <SelectContent>
            {showAllCountries && (
              <SelectItem value="all">All Countries</SelectItem>
            )}
            {Object.keys(GCC_LOCATIONS).map((countryName) => (
              <SelectItem key={countryName} value={countryName}>
                {countryName}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>

      <div className="relative">
        <Select value={city} onValueChange={onCityChange} disabled={!country || country === "all"}>
          <SelectTrigger className="h-12" data-testid="select-city">
            <MapPin className="w-4 h-4 mr-2 text-muted-foreground" />
            <SelectValue placeholder="Select City" />
          </SelectTrigger>
          <SelectContent>
            {country && country !== "all" &&
              GCC_LOCATIONS[country as keyof typeof GCC_LOCATIONS].map((cityName) => (
                <SelectItem key={cityName} value={cityName}>
                  {cityName}
                </SelectItem>
              ))}
          </SelectContent>
        </Select>
      </div>
    </div>
  );
}
