import { useEffect } from "react";
import { useRoute, useLocation } from "wouter";
import { useQuery, useMutation } from "@tanstack/react-query";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { insertPetSchema, type InsertPet, type Pet } from "@shared/schema";
import { apiRequest, queryClient } from "@/lib/queryClient";
import { useToast } from "@/hooks/use-toast";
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
import { ArrowLeft, Upload, X } from "lucide-react";
import { Link } from "wouter";
import { getCurrencyForCountry } from "@/lib/currencies";
import { ObjectUploader } from "@/components/ObjectUploader";

const COUNTRIES = ["Oman", "UAE", "Saudi Arabia", "Qatar", "Kuwait", "Bahrain"];
const CITIES: Record<string, string[]> = {
  "Oman": ["Muscat", "Salalah", "Sohar", "Nizwa", "Sur"],
  "UAE": ["Dubai", "Abu Dhabi", "Sharjah", "Ajman", "Ras Al Khaimah"],
  "Saudi Arabia": ["Riyadh", "Jeddah", "Dammam", "Mecca", "Medina"],
  "Qatar": ["Doha", "Al Wakrah", "Al Rayyan", "Umm Salal", "Al Khor"],
  "Kuwait": ["Kuwait City", "Hawalli", "Salmiya", "Jahra", "Farwaniya"],
  "Bahrain": ["Manama", "Muharraq", "Riffa", "Hamad Town", "Isa Town"],
};
const PET_TYPES = ["dog", "cat", "bird", "rabbit", "fish", "other"];

export default function EditPet() {
  const { toast } = useToast();
  const [, params] = useRoute("/edit-pet/:id");
  const [, setLocation] = useLocation();
  const petId = params?.id;

  const { data: pet, isLoading } = useQuery<Pet>({
    queryKey: [`/api/pets/${petId}`],
    enabled: !!petId,
  });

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

  const selectedCountry = form.watch("country");
  const selectedCity = form.watch("city");
  const currencyPrefix = selectedCountry ? getCurrencyForCountry(selectedCountry) : "";

  useEffect(() => {
    if (pet) {
      form.reset({
        name: pet.name ?? "",
        breed: pet.breed ?? "",
        type: pet.type ?? "",
        age: pet.age ?? "",
        price: pet.price ?? "",
        city: pet.city ?? "",
        country: pet.country ?? "",
        image: pet.image ?? "",
        listingType: pet.listingType ?? "sale",
        contactWhatsapp: pet.contactWhatsapp ?? "",
        contactPhone: pet.contactPhone ?? "",
        contactEmail: pet.contactEmail ?? "",
      });
    }
  }, [pet, form]);

  useEffect(() => {
    if (selectedCountry && selectedCity) {
      const validCities = CITIES[selectedCountry] || [];
      if (!validCities.includes(selectedCity)) {
        form.setValue("city", "");
      }
    }
  }, [selectedCountry, selectedCity, form]);

  const updatePetMutation = useMutation({
    mutationFn: async (data: InsertPet) => {
      return await apiRequest("PUT", `/api/pets/${petId}`, data);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/user/pets"] });
      toast({
        title: "Success",
        description: "Your pet listing has been updated and is pending admin approval.",
      });
      setTimeout(() => {
        setLocation("/dashboard");
      }, 1000);
    },
    onError: () => {
      toast({
        title: "Error",
        description: "Failed to update listing. Please try again.",
        variant: "destructive",
      });
    },
  });

  const onSubmit = (data: InsertPet) => {
    updatePetMutation.mutate(data);
  };

  if (isLoading) {
    return (
      <div className="container mx-auto px-4 py-12">
        <p className="text-center">Loading...</p>
      </div>
    );
  }

  if (!pet) {
    return (
      <div className="container mx-auto px-4 py-12">
        <p className="text-center">Pet not found</p>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-teal-50 to-white dark:from-gray-900 dark:to-gray-800">
      <div className="container mx-auto px-4 py-12">
        <div className="mb-6">
          <Link href="/dashboard">
            <Button variant="outline" data-testid="button-back-dashboard">
              <ArrowLeft className="w-4 h-4 mr-2" />
              Back to Dashboard
            </Button>
          </Link>
        </div>

        <Card className="max-w-3xl mx-auto">
          <CardHeader>
            <CardTitle>Edit Pet Listing</CardTitle>
            <CardDescription>
              Update your pet information. Changes will require admin approval before going live.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <Form {...form}>
              <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
                <FormField
                  control={form.control}
                  name="country"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Country *</FormLabel>
                      <Select onValueChange={field.onChange} value={field.value}>
                        <FormControl>
                          <SelectTrigger data-testid="select-country">
                            <SelectValue placeholder="Select country" />
                          </SelectTrigger>
                        </FormControl>
                        <SelectContent>
                          {COUNTRIES.map((country) => (
                            <SelectItem key={country} value={country}>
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
                      <Select onValueChange={field.onChange} value={field.value} disabled={!selectedCountry}>
                        <FormControl>
                          <SelectTrigger data-testid="select-city">
                            <SelectValue placeholder="Select city" />
                          </SelectTrigger>
                        </FormControl>
                        <SelectContent>
                          {selectedCountry && CITIES[selectedCountry]?.map((city) => (
                            <SelectItem key={city} value={city}>
                              {city}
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
                  name="name"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Pet Name *</FormLabel>
                      <FormControl>
                        <Input {...field} data-testid="input-name" />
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
                      <Select onValueChange={field.onChange} value={field.value}>
                        <FormControl>
                          <SelectTrigger data-testid="select-type">
                            <SelectValue placeholder="Select type" />
                          </SelectTrigger>
                        </FormControl>
                        <SelectContent>
                          {PET_TYPES.map((type) => (
                            <SelectItem key={type} value={type}>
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
                      <FormLabel>Breed</FormLabel>
                      <FormControl>
                        <Input {...field} data-testid="input-breed" />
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
                      <FormLabel>Age</FormLabel>
                      <FormControl>
                        <Input {...field} placeholder="e.g., 2 years" data-testid="input-age" />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <FormField
                  control={form.control}
                  name="listingType"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Listing Type *</FormLabel>
                      <FormControl>
                        <RadioGroup onValueChange={field.onChange} value={field.value} className="flex gap-4">
                          <div className="flex items-center space-x-2">
                            <input type="radio" id="sale" value="sale" checked={field.value === "sale"} onChange={() => field.onChange("sale")} className="cursor-pointer" data-testid="radio-sale" />
                            <label htmlFor="sale" className="cursor-pointer">For Sale</label>
                          </div>
                          <div className="flex items-center space-x-2">
                            <input type="radio" id="adoption" value="adoption" checked={field.value === "adoption"} onChange={() => field.onChange("adoption")} className="cursor-pointer" data-testid="radio-adoption" />
                            <label htmlFor="adoption" className="cursor-pointer">Adoption</label>
                          </div>
                        </RadioGroup>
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
                        <div className="relative">
                          {currencyPrefix && (
                            <div className="absolute left-3 top-1/2 -translate-y-1/2 text-sm text-muted-foreground font-medium pointer-events-none">
                              {currencyPrefix}
                            </div>
                          )}
                          <Input
                            {...field}
                            placeholder='Enter price or "Free"'
                            className={currencyPrefix ? "pl-16" : ""}
                            data-testid="input-price"
                          />
                        </div>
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
                          onComplete={(objectPath: string) => {
                            field.onChange(objectPath);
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

                <FormField
                  control={form.control}
                  name="contactPhone"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Phone Number *</FormLabel>
                      <FormControl>
                        <PhoneInput
                          international
                          defaultCountry="OM"
                          value={field.value}
                          onChange={field.onChange}
                          className="flex h-9 w-full rounded-md border border-input bg-transparent px-3 py-1 text-sm shadow-sm transition-colors file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring disabled:cursor-not-allowed disabled:opacity-50"
                          data-testid="input-phone"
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
                      <FormLabel>WhatsApp Number</FormLabel>
                      <FormControl>
                        <PhoneInput
                          international
                          defaultCountry="OM"
                          value={field.value}
                          onChange={field.onChange}
                          className="flex h-9 w-full rounded-md border border-input bg-transparent px-3 py-1 text-sm shadow-sm transition-colors file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring disabled:cursor-not-allowed disabled:opacity-50"
                          data-testid="input-whatsapp"
                        />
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
                      <FormLabel>Email</FormLabel>
                      <FormControl>
                        <Input type="email" {...field} data-testid="input-email" />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <div className="flex gap-4">
                  <Link href="/dashboard" className="flex-1">
                    <Button type="button" variant="outline" className="w-full" data-testid="button-cancel">
                      Cancel
                    </Button>
                  </Link>
                  <Button
                    type="submit"
                    className="flex-1 bg-teal-600 hover:bg-teal-700"
                    disabled={updatePetMutation.isPending}
                    data-testid="button-submit"
                  >
                    {updatePetMutation.isPending ? "Updating..." : "Update Listing"}
                  </Button>
                </div>
              </form>
            </Form>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
