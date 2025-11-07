import { useEffect, useState } from "react";
import { useRoute, useLocation } from "wouter";
import { useQuery, useMutation } from "@tanstack/react-query";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { insertBusinessSchema, type InsertBusiness, type Business } from "@shared/schema";
import { apiRequest, queryClient } from "@/lib/queryClient";
import { useToast } from "@/hooks/use-toast";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Checkbox } from "@/components/ui/checkbox";
import PhoneInput from "react-phone-number-input";
import "react-phone-number-input/style.css";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
  FormDescription,
} from "@/components/ui/form";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { ArrowLeft } from "lucide-react";
import { Link } from "wouter";
import { z } from "zod";

const COUNTRIES = ["Oman", "UAE", "Saudi Arabia", "Qatar", "Kuwait", "Bahrain"];
const CITIES: Record<string, string[]> = {
  "Oman": ["Muscat", "Salalah", "Sohar", "Nizwa", "Sur"],
  "UAE": ["Dubai", "Abu Dhabi", "Sharjah", "Ajman", "Ras Al Khaimah"],
  "Saudi Arabia": ["Riyadh", "Jeddah", "Dammam", "Mecca", "Medina"],
  "Qatar": ["Doha", "Al Wakrah", "Al Rayyan", "Umm Salal", "Al Khor"],
  "Kuwait": ["Kuwait City", "Hawalli", "Salmiya", "Jahra", "Farwaniya"],
  "Bahrain": ["Manama", "Muharraq", "Riffa", "Hamad Town", "Isa Town"],
};

const CATEGORIES = [
  "Pet Shop",
  "Veterinary",
  "Grooming",
  "Training",
  "Boarding",
  "Cattle Care",
];

const SERVICES = [
  "Pet Food",
  "Accessories",
  "Toys",
  "Grooming Supplies",
  "Surgery",
  "Vaccinations",
  "Check-ups",
  "Emergency Care",
  "Dental",
  "Bath & Brush",
  "Haircut",
  "Nail Trim",
  "Spa Treatment",
  "Obedience Training",
  "Puppy Classes",
  "Behavioral Consultation",
  "Day Boarding",
  "Overnight Stay",
  "Veterinary Services",
  "Feeding",
  "Shelter",
];

const formSchema = z.object({
  name: z.string().min(1, "Business name is required"),
  category: z.array(z.string()).min(1, "Select at least one category"),
  services: z.array(z.string()).min(1, "Select at least one service"),
  address: z.string().optional(),
  city: z.string().min(1, "City is required"),
  country: z.string().min(1, "Country is required"),
  whatsapp: z.string()
    .refine(
      (val) => !val || val.startsWith("+"),
      "WhatsApp number must include country code"
    )
    .optional(),
  phone: z.string()
    .refine(
      (val) => !val || val.startsWith("+"),
      "Phone number must include country code"
    )
    .optional(),
  email: z.string().email("Invalid email address").min(1, "Email is required"),
  facebook: z.string().url("Invalid Facebook URL").optional().or(z.literal("")),
  instagram: z.string().url("Invalid Instagram URL").optional().or(z.literal("")),
  twitter: z.string().url("Invalid X (Twitter) URL").optional().or(z.literal("")),
  youtube: z.string().url("Invalid YouTube URL").optional().or(z.literal("")),
  googleMapUrl: z.string().min(1, "Google Maps URL is required"),
  googleMapRating: z.string()
    .refine(
      (val) => !val || (!isNaN(parseFloat(val)) && parseFloat(val) >= 0 && parseFloat(val) <= 5),
      "Rating must be between 0 and 5"
    )
    .optional()
    .or(z.literal("")),
  image: z.string().optional(),
});

type FormData = z.infer<typeof formSchema>;

export default function EditBusiness() {
  const { toast } = useToast();
  const [, params] = useRoute("/edit-business/:id");
  const [, setLocation] = useLocation();
  const businessId = params?.id;

  const [selectedCategories, setSelectedCategories] = useState<string[]>([]);
  const [selectedServices, setSelectedServices] = useState<string[]>([]);

  const { data: business, isLoading } = useQuery<Business>({
    queryKey: [`/api/businesses/${businessId}`],
    enabled: !!businessId,
  });

  const form = useForm<FormData>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      name: "",
      category: [],
      services: [],
      address: "",
      city: "",
      country: "",
      whatsapp: "",
      phone: "",
      email: "",
      facebook: "",
      instagram: "",
      twitter: "",
      youtube: "",
      googleMapUrl: "",
      googleMapRating: "",
      image: "",
    },
  });

  const selectedCountry = form.watch("country");
  const selectedCity = form.watch("city");

  useEffect(() => {
    if (business) {
      const categories = Array.isArray(business.category) 
        ? business.category 
        : (business.category ? [business.category as any] : []);
      const services = Array.isArray(business.services) 
        ? business.services 
        : (business.services ? [business.services as any] : []);

      setSelectedCategories(categories);
      setSelectedServices(services);

      form.reset({
        name: business.name ?? "",
        category: categories,
        services: services,
        address: business.address ?? "",
        city: business.city ?? "",
        country: business.country ?? "",
        whatsapp: business.whatsapp ?? "",
        phone: business.phone ?? "",
        email: business.email ?? "",
        facebook: business.facebook ?? "",
        instagram: business.instagram ?? "",
        twitter: business.twitter ?? "",
        youtube: business.youtube ?? "",
        googleMapUrl: business.googleMapUrl ?? "",
        googleMapRating: business.googleMapRating?.toString() ?? "",
        image: business.image ?? "",
      });
    }
  }, [business, form]);

  useEffect(() => {
    if (selectedCountry && selectedCity) {
      const validCities = CITIES[selectedCountry] || [];
      if (!validCities.includes(selectedCity)) {
        form.setValue("city", "");
      }
    }
  }, [selectedCountry, selectedCity, form]);

  const updateBusinessMutation = useMutation({
    mutationFn: async (data: FormData) => {
      const submitData: InsertBusiness = {
        ...data,
        category: data.category,
        services: data.services,
        googleMapRating: data.googleMapRating ? parseFloat(data.googleMapRating) : undefined,
      };
      return await apiRequest("PUT", `/api/businesses/${businessId}`, submitData);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/user/businesses"] });
      toast({
        title: "Success",
        description: "Your business listing has been updated and is pending admin approval.",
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

  const onSubmit = (data: FormData) => {
    updateBusinessMutation.mutate(data);
  };

  const toggleCategory = (category: string) => {
    const updated = selectedCategories.includes(category)
      ? selectedCategories.filter((c) => c !== category)
      : [...selectedCategories, category];
    setSelectedCategories(updated);
    form.setValue("category", updated);
  };

  const toggleService = (service: string) => {
    const updated = selectedServices.includes(service)
      ? selectedServices.filter((s) => s !== service)
      : [...selectedServices, service];
    setSelectedServices(updated);
    form.setValue("services", updated);
  };

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <p className="text-muted-foreground">Loading...</p>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      <div className="max-w-4xl mx-auto px-4 py-12">
        <Link href="/dashboard">
          <Button variant="ghost" className="mb-6" data-testid="button-back">
            <ArrowLeft className="w-4 h-4 mr-2" />
            Back to Dashboard
          </Button>
        </Link>

        <div className="mb-8">
          <h1 className="text-4xl font-bold mb-2">Edit Business Listing</h1>
          <p className="text-muted-foreground">
            Update your business information. Changes will require admin approval before going live.
          </p>
        </div>

        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8">
            <Card>
              <CardHeader>
                <CardTitle>Basic Information</CardTitle>
                <CardDescription>Update your business name and location</CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <FormField
                  control={form.control}
                  name="name"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Business Name *</FormLabel>
                      <FormControl>
                        <Input placeholder="Enter business name" {...field} data-testid="input-business-name" />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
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
                            {selectedCountry &&
                              CITIES[selectedCountry]?.map((city) => (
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
                </div>

                <FormField
                  control={form.control}
                  name="address"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Street Address</FormLabel>
                      <FormControl>
                        <Input placeholder="Enter street address (optional)" {...field} data-testid="input-address" />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Categories & Services</CardTitle>
                <CardDescription>Select what your business offers</CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <FormField
                  control={form.control}
                  name="category"
                  render={() => (
                    <FormItem>
                      <FormLabel>Business Categories *</FormLabel>
                      <FormDescription>Select all that apply</FormDescription>
                      <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
                        {CATEGORIES.map((category) => (
                          <div key={category} className="flex items-center space-x-2">
                            <Checkbox
                              checked={selectedCategories.includes(category)}
                              onCheckedChange={() => toggleCategory(category)}
                              data-testid={`checkbox-category-${category.toLowerCase().replace(/\s+/g, "-")}`}
                            />
                            <label className="text-sm cursor-pointer" onClick={() => toggleCategory(category)}>
                              {category}
                            </label>
                          </div>
                        ))}
                      </div>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <FormField
                  control={form.control}
                  name="services"
                  render={() => (
                    <FormItem>
                      <FormLabel>Services Offered *</FormLabel>
                      <FormDescription>Select all services you provide</FormDescription>
                      <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
                        {SERVICES.map((service) => (
                          <div key={service} className="flex items-center space-x-2">
                            <Checkbox
                              checked={selectedServices.includes(service)}
                              onCheckedChange={() => toggleService(service)}
                              data-testid={`checkbox-service-${service.toLowerCase().replace(/\s+/g, "-")}`}
                            />
                            <label className="text-sm cursor-pointer" onClick={() => toggleService(service)}>
                              {service}
                            </label>
                          </div>
                        ))}
                      </div>
                      <FormMessage />
                    </FormItem>
                  )}
                />
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Contact Information</CardTitle>
                <CardDescription>How customers can reach you</CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <FormField
                  control={form.control}
                  name="email"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Email *</FormLabel>
                      <FormControl>
                        <Input type="email" placeholder="business@example.com" {...field} data-testid="input-email" />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <FormField
                  control={form.control}
                  name="whatsapp"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>WhatsApp Number</FormLabel>
                      <FormControl>
                        <PhoneInput
                          {...field}
                          international
                          defaultCountry={selectedCountry === "UAE" ? "AE" : selectedCountry === "Saudi Arabia" ? "SA" : "OM"}
                          placeholder="+968 9999 9999"
                          className="flex h-9 w-full rounded-md border border-input bg-transparent px-3 py-1 text-sm shadow-sm transition-colors"
                          data-testid="input-whatsapp"
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <FormField
                  control={form.control}
                  name="phone"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Phone Number</FormLabel>
                      <FormControl>
                        <PhoneInput
                          {...field}
                          international
                          defaultCountry={selectedCountry === "UAE" ? "AE" : selectedCountry === "Saudi Arabia" ? "SA" : "OM"}
                          placeholder="+968 9999 9999"
                          className="flex h-9 w-full rounded-md border border-input bg-transparent px-3 py-1 text-sm shadow-sm transition-colors"
                          data-testid="input-phone"
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Social Media & Location</CardTitle>
                <CardDescription>Optional: Add your social media and map link</CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <FormField
                  control={form.control}
                  name="googleMapUrl"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Google Maps URL *</FormLabel>
                      <FormControl>
                        <Input placeholder="https://maps.google.com/..." {...field} data-testid="input-google-map-url" />
                      </FormControl>
                      <FormDescription>
                        Share your Google Maps link so customers can find you
                      </FormDescription>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <FormField
                  control={form.control}
                  name="googleMapRating"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Google Maps Rating</FormLabel>
                      <FormControl>
                        <Input type="number" step="0.1" min="0" max="5" placeholder="4.5" {...field} data-testid="input-google-map-rating" />
                      </FormControl>
                      <FormDescription>Your current Google Maps rating (0-5)</FormDescription>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <FormField
                    control={form.control}
                    name="facebook"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Facebook URL</FormLabel>
                        <FormControl>
                          <Input placeholder="https://facebook.com/..." {...field} data-testid="input-facebook" />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />

                  <FormField
                    control={form.control}
                    name="instagram"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Instagram URL</FormLabel>
                        <FormControl>
                          <Input placeholder="https://instagram.com/..." {...field} data-testid="input-instagram" />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />

                  <FormField
                    control={form.control}
                    name="twitter"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>X (Twitter) URL</FormLabel>
                        <FormControl>
                          <Input placeholder="https://x.com/..." {...field} data-testid="input-twitter" />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />

                  <FormField
                    control={form.control}
                    name="youtube"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>YouTube URL</FormLabel>
                        <FormControl>
                          <Input placeholder="https://youtube.com/..." {...field} data-testid="input-youtube" />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                </div>
              </CardContent>
            </Card>

            <div className="flex justify-end gap-4">
              <Link href="/dashboard">
                <Button type="button" variant="outline" data-testid="button-cancel">
                  Cancel
                </Button>
              </Link>
              <Button 
                type="submit" 
                disabled={updateBusinessMutation.isPending}
                data-testid="button-save-changes"
              >
                {updateBusinessMutation.isPending ? "Saving..." : "Save Changes"}
              </Button>
            </div>
          </form>
        </Form>
      </div>
    </div>
  );
}
