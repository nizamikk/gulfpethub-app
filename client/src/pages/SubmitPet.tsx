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
import PhoneInput from "react-phone-number-input";
import "react-phone-number-input/style.css";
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
import { SiWhatsapp } from "react-icons/si";
import { Phone, Upload, X, CheckCircle } from "lucide-react";
import { ObjectUploader } from "@/components/ObjectUploader";
import {
  AlertDialog,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog";
import { useLocation } from "wouter";

const COUNTRIES = ["Oman", "UAE", "Saudi Arabia", "Qatar", "Kuwait", "Bahrain"];

const COUNTRY_CODES: Record<string, string> = {
  "Oman": "+968",
  "UAE": "+971",
  "Saudi Arabia": "+966",
  "Qatar": "+974",
  "Kuwait": "+965",
  "Bahrain": "+973",
};

const COUNTRY_CURRENCIES: Record<string, string> = {
  "Oman": "OMR",
  "UAE": "AED",
  "Saudi Arabia": "SAR",
  "Qatar": "QAR",
  "Kuwait": "KWD",
  "Bahrain": "BHD",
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
  const [showConfirmation, setShowConfirmation] = useState(false);
  const [, setLocation] = useLocation();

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
      form.reset();
      setSelectedCountry("");
      setShowConfirmation(true);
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
                      <FormLabel>Breed (Optional)</FormLabel>
                      <FormControl>
                        <Input
                          placeholder="e.g., Persian Cat, Golden Retriever"
                          data-testid="input-breed"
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
                  render={({ field }) => {
                    const currency = selectedCountry ? COUNTRY_CURRENCIES[selectedCountry] : "";
                    
                    return (
                      <FormItem>
                        <FormLabel>Price *</FormLabel>
                        <FormControl>
                          <div className="relative">
                            {currency && (
                              <span className="absolute left-3 top-1/2 -translate-y-1/2 text-sm font-medium text-muted-foreground">
                                {currency}
                              </span>
                            )}
                            <Input
                              placeholder={currency ? `e.g., 150 or Free` : "e.g., 150 OMR or Free"}
                              className={currency ? "pl-16" : ""}
                              data-testid="input-price"
                              {...field}
                            />
                          </div>
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    );
                  }}
                />

                {/* WhatsApp Number */}
                <FormField
                  control={form.control}
                  name="contactWhatsapp"
                  render={({ field }) => {
                    const countryCode = selectedCountry ? COUNTRY_CODES[selectedCountry] : "";
                    
                    const handleWhatsAppChange = (value: string | undefined) => {
                      // If no country selected, allow any value
                      if (!countryCode) {
                        field.onChange(value);
                        return;
                      }
                      
                      // Country is selected - enforce strict protection
                      // Case 1: Value is undefined, empty, or too short - force country code
                      if (!value || value.length < countryCode.length) {
                        field.onChange(countryCode);
                        return;
                      }
                      
                      // Case 2: Value doesn't start with country code - force country code
                      if (!value.startsWith(countryCode)) {
                        field.onChange(countryCode);
                        return;
                      }
                      
                      // Case 3: User is trying to delete part of country code - keep only digits after code
                      if (value.length < (field.value?.length || 0)) {
                        // User is deleting - ensure country code stays intact
                        if (value.length <= countryCode.length) {
                          field.onChange(countryCode);
                          return;
                        }
                      }
                      
                      // All validations passed - allow the change
                      field.onChange(value);
                    };
                    
                    return (
                      <FormItem>
                        <FormLabel>
                          <div className="flex items-center gap-2">
                            <SiWhatsapp className="w-4 h-4" />
                            WhatsApp Number (Recommended)
                          </div>
                        </FormLabel>
                        <FormControl>
                          <PhoneInput
                            international
                            defaultCountry={selectedCountry === "UAE" ? "AE" : 
                                          selectedCountry === "Saudi Arabia" ? "SA" :
                                          selectedCountry === "Qatar" ? "QA" :
                                          selectedCountry === "Kuwait" ? "KW" :
                                          selectedCountry === "Bahrain" ? "BH" :
                                          selectedCountry === "Oman" ? "OM" : undefined}
                            value={field.value || undefined}
                            onChange={handleWhatsAppChange}
                            className="phone-input"
                            data-testid="input-whatsapp"
                            placeholder="Enter your phone number"
                          />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    );
                  }}
                />

                {/* Phone Number */}
                <FormField
                  control={form.control}
                  name="contactPhone"
                  render={({ field }) => {
                    const countryCode = selectedCountry ? COUNTRY_CODES[selectedCountry] : "";
                    
                    const handlePhoneChange = (value: string | undefined) => {
                      // If no country selected, allow any value
                      if (!countryCode) {
                        field.onChange(value);
                        return;
                      }
                      
                      // Country is selected - enforce strict protection
                      // Case 1: Value is undefined, empty, or too short - force country code
                      if (!value || value.length < countryCode.length) {
                        field.onChange(countryCode);
                        return;
                      }
                      
                      // Case 2: Value doesn't start with country code - force country code
                      if (!value.startsWith(countryCode)) {
                        field.onChange(countryCode);
                        return;
                      }
                      
                      // Case 3: User is trying to delete part of country code - prevent it
                      if (value.length < (field.value?.length || 0)) {
                        // User is deleting - ensure country code stays intact
                        if (value.length <= countryCode.length) {
                          field.onChange(countryCode);
                          return;
                        }
                      }
                      
                      // All validations passed - allow the change
                      field.onChange(value);
                    };
                    
                    return (
                      <FormItem>
                        <FormLabel>
                          <div className="flex items-center gap-2">
                            <Phone className="w-4 h-4" />
                            Phone Number *
                          </div>
                        </FormLabel>
                        <FormControl>
                          <PhoneInput
                            international
                            defaultCountry={selectedCountry === "UAE" ? "AE" : 
                                          selectedCountry === "Saudi Arabia" ? "SA" :
                                          selectedCountry === "Qatar" ? "QA" :
                                          selectedCountry === "Kuwait" ? "KW" :
                                          selectedCountry === "Bahrain" ? "BH" :
                                          selectedCountry === "Oman" ? "OM" : undefined}
                            value={field.value || undefined}
                            onChange={handlePhoneChange}
                            className="phone-input"
                            data-testid="input-phone"
                            placeholder="Enter your phone number"
                          />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    );
                  }}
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
                      <FormLabel>Pet Photo (Optional)</FormLabel>
                      <div className="space-y-3">
                        {field.value && (
                          <div className="relative inline-block">
                            <img
                              src={field.value}
                              alt="Pet preview"
                              className="h-32 w-32 object-cover rounded-lg border-2 border-border"
                            />
                            <button
                              type="button"
                              onClick={() => field.onChange("")}
                              className="absolute -top-2 -right-2 p-1 bg-destructive text-destructive-foreground rounded-full hover:bg-destructive/90"
                              data-testid="button-remove-image"
                            >
                              <X className="w-4 h-4" />
                            </button>
                          </div>
                        )}
                        <ObjectUploader
                          maxFileSize={10485760}
                          buttonVariant="outline"
                          buttonClassName="w-full"
                          onGetUploadParameters={async () => {
                            const response = await apiRequest("POST", "/api/objects/upload", {}) as unknown as { uploadURL: string };
                            return {
                              method: "PUT" as const,
                              url: response.uploadURL,
                            };
                          }}
                          onComplete={(uploadURL: string) => {
                            field.onChange(uploadURL);
                            toast({
                              title: "Success!",
                              description: "Image uploaded successfully",
                            });
                          }}
                        >
                          <div className="flex items-center gap-2">
                            <Upload className="w-4 h-4" />
                            <span>{field.value ? "Change Photo" : "Upload Photo"}</span>
                          </div>
                        </ObjectUploader>
                        <p className="text-sm text-muted-foreground">
                          Upload from camera or gallery (max 10MB)
                        </p>
                      </div>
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

      <AlertDialog open={showConfirmation} onOpenChange={setShowConfirmation}>
        <AlertDialogContent className="max-w-md">
          <AlertDialogHeader className="text-center">
            <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-green-100 dark:bg-green-900">
              <CheckCircle className="h-10 w-10 text-green-600 dark:text-green-400" />
            </div>
            <AlertDialogTitle className="text-2xl">Listing Submitted!</AlertDialogTitle>
            <AlertDialogDescription className="text-base">
              Your pet listing has been successfully submitted for review. You will be notified once it's approved and published on Gulf Pet Hub.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <Button
              onClick={() => {
                setShowConfirmation(false);
                setLocation("/dashboard");
              }}
              className="w-full"
              data-testid="button-confirmation-ok"
            >
              OK
            </Button>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </div>
  );
}
