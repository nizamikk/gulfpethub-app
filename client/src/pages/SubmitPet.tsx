import { useState, useEffect } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { insertPetSchema, type InsertPet } from "@shared/schema";
import { useMutation } from "@tanstack/react-query";
import { apiRequest, queryClient } from "@/lib/queryClient";
import { useToast } from "@/hooks/use-toast";
import { useAuth } from "@/hooks/useAuth";
import { isUnauthorizedError } from "@/lib/authUtils";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";

const COUNTRIES = ["Oman", "UAE", "Saudi Arabia", "Qatar", "Kuwait", "Bahrain"];

const COUNTRY_CODES: Record<string, string> = {
  "Oman": "+968",
  "UAE": "+971",
  "Saudi Arabia": "+966",
  "Qatar": "+974",
  "Kuwait": "+965",
  "Bahrain": "+973",
};

const COUNTRY_FLAGS: Record<string, string> = {
  "Oman": "🇴🇲",
  "UAE": "🇦🇪",
  "Saudi Arabia": "🇸🇦",
  "Qatar": "🇶🇦",
  "Kuwait": "🇰🇼",
  "Bahrain": "🇧🇭",
};

const CITIES: Record<string, string[]> = {
  "Oman": ["Muscat", "Salalah", "Sohar", "Nizwa", "Sur"],
  "UAE": ["Dubai", "Abu Dhabi", "Sharjah", "Ajman", "Ras Al Khaimah"],
  "Saudi Arabia": ["Riyadh", "Jeddah", "Dammam", "Mecca", "Medina"],
  "Qatar": ["Doha", "Al Wakrah", "Al Rayyan", "Umm Salal", "Al Khor"],
  "Kuwait": ["Kuwait City", "Hawalli", "Salmiya", "Jahra", "Farwaniya"],
  "Bahrain": ["Manama", "Muharraq", "Riffa", "Hamad Town", "Isa Town"],
};

const PET_TYPES = ["dog", "cat", "bird", "rabbit", "fish", "other"];

export default function SubmitPet() {
  const { toast } = useToast();
  const { isAuthenticated, isLoading } = useAuth();
  const [selectedCountry, setSelectedCountry] = useState<string>("");
  const [whatsappCountryCode, setWhatsappCountryCode] = useState<string>("Oman");
  const [phoneCountryCode, setPhoneCountryCode] = useState<string>("Oman");

  // All hooks must be called unconditionally before any returns
  const form = useForm<InsertPet>({
    resolver: zodResolver(insertPetSchema),
    defaultValues: {
      name: "",
      breed: "",
      type: "",
      age: "",
      price: "",
      city: "",
      country: "",
      image: "",
      listingType: "sale",
      contactWhatsapp: "",
      contactPhone: "",
      contactEmail: "",
    },
  });

  const createPetMutation = useMutation({
    mutationFn: async (data: InsertPet) => {
      return await apiRequest("POST", "/api/pets", data);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/pets"] });
      toast({
        title: "Success!",
        description: "Your pet listing has been submitted for review.",
      });
      form.reset();
      setSelectedCountry("");
    },
    onError: (error) => {
      if (isUnauthorizedError(error as Error)) {
        toast({
          title: "Unauthorized",
          description: "You are logged out. Logging in again...",
          variant: "destructive",
        });
        setTimeout(() => {
          window.location.href = "/api/login";
        }, 500);
        return;
      }
      toast({
        title: "Error",
        description: "Failed to submit listing. Please try again.",
        variant: "destructive",
      });
    },
  });

  const onSubmit = (data: InsertPet) => {
    createPetMutation.mutate(data);
  };

  // Redirect to login if not authenticated
  useEffect(() => {
    if (!isLoading && !isAuthenticated) {
      toast({
        title: "Authentication Required",
        description: "Please log in to submit a pet listing.",
        variant: "destructive",
      });
      setTimeout(() => {
        window.location.href = "/api/login";
      }, 500);
    }
  }, [isAuthenticated, isLoading, toast]);

  // Show loading while checking authentication
  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <p className="text-muted-foreground">Loading...</p>
      </div>
    );
  }

  // Don't render form if not authenticated
  if (!isAuthenticated) {
    return null;
  }

  return (
    <div className="min-h-screen bg-background">
      <div className="max-w-3xl mx-auto px-4 py-12">
        <div className="mb-8">
          <h1 className="text-4xl font-bold mb-2">List Your Pet</h1>
          <p className="text-muted-foreground">
            Submit your pet for sale or adoption on Gulf Pet Hub
          </p>
        </div>

        <Card>
          <CardHeader>
            <CardTitle>Pet Information</CardTitle>
            <CardDescription>
              Fill in your pet details. All listings are reviewed before being published.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <Form {...form}>
              <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
                <FormField
                  control={form.control}
                  name="listingType"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Listing Type</FormLabel>
                      <FormControl>
                        <RadioGroup
                          onValueChange={field.onChange}
                          defaultValue={field.value}
                          className="flex gap-4"
                          data-testid="radio-listing-type"
                        >
                          <div className="flex items-center space-x-2">
                            <RadioGroupItem value="sale" id="sale" data-testid="radio-sale" />
                            <label htmlFor="sale" className="cursor-pointer">
                              For Sale
                            </label>
                          </div>
                          <div className="flex items-center space-x-2">
                            <RadioGroupItem value="adoption" id="adoption" data-testid="radio-adoption" />
                            <label htmlFor="adoption" className="cursor-pointer">
                              For Adoption
                            </label>
                          </div>
                        </RadioGroup>
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                {/* Country and City moved to top */}
                <div className="grid grid-cols-2 gap-4">
                  <FormField
                    control={form.control}
                    name="country"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Country *</FormLabel>
                        <Select
                          onValueChange={(value) => {
                            field.onChange(value);
                            setSelectedCountry(value);
                            setWhatsappCountryCode(value);
                            setPhoneCountryCode(value);
                            form.setValue("city", "");
                          }}
                          defaultValue={field.value}
                        >
                          <FormControl>
                            <SelectTrigger data-testid="select-country">
                              <SelectValue placeholder="Select country" />
                            </SelectTrigger>
                          </FormControl>
                          <SelectContent>
                            {COUNTRIES.map((country) => (
                              <SelectItem key={country} value={country} data-testid={`option-country-${country.toLowerCase().replace(/\s+/g, '-')}`}>
                                {country}
                              </SelectItem>
                            ))}
                          </SelectContent>
                        </Select>
                        <FormMessage />
                      </FormItem>
                    )}
                  />

                  <FormField
                    control={form.control}
                    name="city"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>City *</FormLabel>
                        <Select
                          onValueChange={field.onChange}
                          defaultValue={field.value}
                          disabled={!selectedCountry}
                        >
                          <FormControl>
                            <SelectTrigger data-testid="select-city">
                              <SelectValue placeholder="Select city" />
                            </SelectTrigger>
                          </FormControl>
                          <SelectContent>
                            {selectedCountry &&
                              CITIES[selectedCountry]?.map((city) => (
                                <SelectItem key={city} value={city} data-testid={`option-city-${city.toLowerCase().replace(/\s+/g, '-')}`}>
                                  {city}
                                </SelectItem>
                              ))}
                          </SelectContent>
                        </Select>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                </div>

                <FormField
                  control={form.control}
                  name="name"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Pet Name *</FormLabel>
                      <FormControl>
                        <Input
                          placeholder="Enter your pet's name"
                          data-testid="input-pet-name"
                          {...field}
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <FormField
                  control={form.control}
                  name="type"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Pet Type *</FormLabel>
                      <Select
                        onValueChange={field.onChange}
                        defaultValue={field.value}
                      >
                        <FormControl>
                          <SelectTrigger data-testid="select-pet-type">
                            <SelectValue placeholder="Select pet type" />
                          </SelectTrigger>
                        </FormControl>
                        <SelectContent>
                          {PET_TYPES.map((type) => (
                            <SelectItem key={type} value={type} data-testid={`option-pet-type-${type}`}>
                              {type.charAt(0).toUpperCase() + type.slice(1)}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <FormField
                  control={form.control}
                  name="breed"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Breed *</FormLabel>
                      <FormControl>
                        <Input
                          placeholder="e.g., Persian Cat, Golden Retriever"
                          data-testid="input-breed"
                          {...field}
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <FormField
                  control={form.control}
                  name="age"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Age (Optional)</FormLabel>
                      <FormControl>
                        <Input
                          placeholder="e.g., 2 months, 1 year"
                          data-testid="input-age"
                          {...field}
                          value={field.value || ""}
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <FormField
                  control={form.control}
                  name="price"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Price *</FormLabel>
                      <FormControl>
                        <Input
                          placeholder="e.g., 150 OMR or Free"
                          data-testid="input-price"
                          {...field}
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <FormField
                  control={form.control}
                  name="contactWhatsapp"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>WhatsApp Number (Recommended)</FormLabel>
                      <FormControl>
                        <div className="flex gap-2">
                          <Select
                            value={whatsappCountryCode}
                            onValueChange={setWhatsappCountryCode}
                          >
                            <SelectTrigger className="w-[180px]" data-testid="select-whatsapp-country">
                              <SelectValue>
                                <span className="flex items-center gap-2">
                                  <span className="text-xl">{COUNTRY_FLAGS[whatsappCountryCode]}</span>
                                  <span>{COUNTRY_CODES[whatsappCountryCode]}</span>
                                </span>
                              </SelectValue>
                            </SelectTrigger>
                            <SelectContent>
                              {COUNTRIES.map((country) => (
                                <SelectItem key={country} value={country} data-testid={`option-whatsapp-${country.toLowerCase().replace(/\s+/g, '-')}`}>
                                  <span className="flex items-center gap-2">
                                    <span className="text-xl">{COUNTRY_FLAGS[country]}</span>
                                    <span>{country} {COUNTRY_CODES[country]}</span>
                                  </span>
                                </SelectItem>
                              ))}
                            </SelectContent>
                          </Select>
                          <Input
                            placeholder="e.g., 91234567"
                            data-testid="input-whatsapp"
                            {...field}
                            value={field.value || ""}
                            className="flex-1"
                          />
                        </div>
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <FormField
                  control={form.control}
                  name="contactPhone"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Phone Number</FormLabel>
                      <FormControl>
                        <div className="flex gap-2">
                          <Select
                            value={phoneCountryCode}
                            onValueChange={setPhoneCountryCode}
                          >
                            <SelectTrigger className="w-[180px]" data-testid="select-phone-country">
                              <SelectValue>
                                <span className="flex items-center gap-2">
                                  <span className="text-xl">{COUNTRY_FLAGS[phoneCountryCode]}</span>
                                  <span>{COUNTRY_CODES[phoneCountryCode]}</span>
                                </span>
                              </SelectValue>
                            </SelectTrigger>
                            <SelectContent>
                              {COUNTRIES.map((country) => (
                                <SelectItem key={country} value={country} data-testid={`option-phone-${country.toLowerCase().replace(/\s+/g, '-')}`}>
                                  <span className="flex items-center gap-2">
                                    <span className="text-xl">{COUNTRY_FLAGS[country]}</span>
                                    <span>{country} {COUNTRY_CODES[country]}</span>
                                  </span>
                                </SelectItem>
                              ))}
                            </SelectContent>
                          </Select>
                          <Input
                            placeholder="e.g., 9123 4567"
                            data-testid="input-phone"
                            {...field}
                            value={field.value || ""}
                            className="flex-1"
                          />
                        </div>
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <FormField
                  control={form.control}
                  name="contactEmail"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Email Address</FormLabel>
                      <FormControl>
                        <Input
                          type="email"
                          placeholder="your@email.com"
                          data-testid="input-email"
                          {...field}
                          value={field.value || ""}
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <FormField
                  control={form.control}
                  name="image"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Image URL (Optional)</FormLabel>
                      <FormControl>
                        <Input
                          placeholder="https://example.com/pet-image.jpg"
                          data-testid="input-image"
                          {...field}
                          value={field.value || ""}
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <Button
                  type="submit"
                  className="w-full"
                  disabled={createPetMutation.isPending}
                  data-testid="button-submit-pet"
                >
                  {createPetMutation.isPending ? "Submitting..." : "Submit Listing"}
                </Button>
              </form>
            </Form>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
