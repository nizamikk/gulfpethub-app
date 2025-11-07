import { useState, useEffect } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { insertBusinessSchema, type InsertBusiness } from "@shared/schema";
import { useMutation } from "@tanstack/react-query";
import { apiRequest, queryClient } from "@/lib/queryClient";
import { useToast } from "@/hooks/use-toast";
import { useAuth } from "@/hooks/useAuth";
import { isUnauthorizedError } from "@/lib/authUtils";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Checkbox } from "@/components/ui/checkbox";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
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
import {
  MapPin,
  Mail,
  Phone,
  CheckCircle,
  AlertCircle,
  Facebook,
  Instagram,
  Twitter,
  Youtube,
  Map,
  Building2,
  Star,
} from "lucide-react";
import { SiWhatsapp } from "react-icons/si";
import { z } from "zod";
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

// Extended validation schema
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
      "WhatsApp number must include country code (e.g., +96899383872)"
    )
    .optional(),
  phone: z.string()
    .refine(
      (val) => !val || val.startsWith("+"),
      "Phone number must include country code (e.g., +96899383872)"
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
      "Rating must be a number between 0 and 5"
    )
    .optional()
    .or(z.literal("")),
  image: z.string().optional(),
});

type FormData = z.infer<typeof formSchema>;

export default function SubmitListing() {
  const { toast } = useToast();
  const { isAuthenticated, isLoading } = useAuth();
  const [currentStep, setCurrentStep] = useState(1);
  const [selectedCountry, setSelectedCountry] = useState<string>("");
  const [selectedCategories, setSelectedCategories] = useState<string[]>([]);
  const [selectedServices, setSelectedServices] = useState<string[]>([]);
  const [showConfirmation, setShowConfirmation] = useState(false);
  const [, setLocation] = useLocation();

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

  const createBusinessMutation = useMutation({
    mutationFn: async (data: InsertBusiness) => {
      return await apiRequest("POST", "/api/businesses", data);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/businesses"] });
      form.reset();
      setSelectedCategories([]);
      setSelectedServices([]);
      setSelectedCountry("");
      setCurrentStep(1);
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

  const handleNext = async () => {
    if (currentStep === 1) {
      // Validate step 1 fields
      const fields: (keyof FormData)[] = ["name", "category", "services", "city", "country", "email", "googleMapUrl"];
      const isValid = await form.trigger(fields);
      
      if (!isValid) {
        toast({
          title: "Validation Error",
          description: "Please fill in all required fields correctly",
          variant: "destructive",
        });
        return;
      }
      setCurrentStep(2);
    } else if (currentStep === 2) {
      // Verify all fields
      const isValid = await form.trigger();
      if (!isValid) {
        toast({
          title: "Validation Error",
          description: "Please fix all errors before proceeding",
          variant: "destructive",
        });
        return;
      }
      setCurrentStep(3);
    }
  };

  const handleBack = () => {
    setCurrentStep((prev) => Math.max(1, prev - 1));
  };

  const onSubmit = (data: FormData) => {
    const submitData: InsertBusiness = {
      ...data,
      category: selectedCategories,
      services: selectedServices,
      googleMapRating: data.googleMapRating ? parseFloat(data.googleMapRating) : null,
    };
    createBusinessMutation.mutate(submitData);
  };

  // Auto-populate country code when country is selected
  useEffect(() => {
    if (selectedCountry && COUNTRY_CODES[selectedCountry]) {
      const countryCode = COUNTRY_CODES[selectedCountry];
      
      // Update WhatsApp field if empty or doesn't have country code
      const currentWhatsApp = form.getValues("whatsapp");
      if (!currentWhatsApp || !currentWhatsApp.startsWith(countryCode)) {
        form.setValue("whatsapp", countryCode);
      }
      
      // Update Phone field if it has a value but doesn't have country code
      const currentPhone = form.getValues("phone");
      if (currentPhone && !currentPhone.startsWith(countryCode)) {
        form.setValue("phone", countryCode);
      }
    }
  }, [selectedCountry, form]);

  useEffect(() => {
    if (!isLoading && !isAuthenticated) {
      toast({
        title: "Authentication Required",
        description: "Please log in to submit a business listing.",
        variant: "destructive",
      });
      setTimeout(() => {
        window.location.href = "/api/login";
      }, 500);
    }
  }, [isAuthenticated, isLoading, toast]);

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <p className="text-muted-foreground">Loading...</p>
      </div>
    );
  }

  if (!isAuthenticated) {
    return null;
  }

  return (
    <div className="min-h-screen bg-background">
      <div className="max-w-4xl mx-auto px-4 py-12">
        <div className="mb-8">
          <h1 className="text-4xl font-bold mb-2">List Your Business</h1>
          <p className="text-muted-foreground">
            Submit your pet service business to Gulf Pet Hub directory
          </p>
        </div>

        {/* Progress Indicator */}
        <div className="mb-8">
          <div className="flex items-center justify-between mb-4">
            {[1, 2, 3].map((step) => (
              <div key={step} className="flex items-center flex-1">
                <div
                  className={`flex items-center justify-center w-10 h-10 rounded-full border-2 ${
                    currentStep >= step
                      ? "bg-primary border-primary text-primary-foreground"
                      : "border-border bg-background"
                  }`}
                  data-testid={`step-indicator-${step}`}
                >
                  {currentStep > step ? <CheckCircle className="w-5 h-5" /> : step}
                </div>
                {step < 3 && (
                  <div
                    className={`flex-1 h-1 mx-2 ${
                      currentStep > step ? "bg-primary" : "bg-border"
                    }`}
                  />
                )}
              </div>
            ))}
          </div>
          <div className="flex justify-between text-sm text-muted-foreground">
            <span>Fill Form</span>
            <span>Verify</span>
            <span>Confirm</span>
          </div>
        </div>

        <Card>
          <CardHeader>
            <CardTitle>
              {currentStep === 1 && "Business Information"}
              {currentStep === 2 && "Verify Your Information"}
              {currentStep === 3 && "Confirm Contact Details"}
            </CardTitle>
            <CardDescription>
              {currentStep === 1 && "Fill in your business details"}
              {currentStep === 2 && "Review and verify all information is correct"}
              {currentStep === 3 && "Please confirm your contact details before submitting"}
            </CardDescription>
          </CardHeader>
          <CardContent>
            <Form {...form}>
              <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
                {/* Step 1: Fill Form */}
                {currentStep === 1 && (
                  <div className="space-y-6">
                    {/* Location - Country and City moved to top */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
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

                    {/* Business Name */}
                    <FormField
                      control={form.control}
                      name="name"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Business Name *</FormLabel>
                          <FormControl>
                            <div className="relative">
                              <Building2 className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                              <Input
                                placeholder="Enter your business name"
                                className="pl-10"
                                data-testid="input-business-name"
                                {...field}
                              />
                            </div>
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />

                    {/* Categories (Multiple Selection) */}
                    <div>
                      <FormLabel>Categories * (Select all that apply)</FormLabel>
                      <div className="grid grid-cols-2 md:grid-cols-3 gap-3 mt-2">
                        {CATEGORIES.map((category) => (
                          <div key={category} className="flex items-center space-x-2">
                            <Checkbox
                              id={category}
                              checked={selectedCategories.includes(category)}
                              onCheckedChange={() => toggleCategory(category)}
                              data-testid={`checkbox-category-${category.toLowerCase().replace(/\s+/g, "-")}`}
                            />
                            <label
                              htmlFor={category}
                              className="text-sm font-medium leading-none cursor-pointer"
                            >
                              {category}
                            </label>
                          </div>
                        ))}
                      </div>
                      {form.formState.errors.category && (
                        <p className="text-sm text-destructive mt-2">
                          {form.formState.errors.category.message}
                        </p>
                      )}
                    </div>

                    {/* Services */}
                    <div>
                      <FormLabel>Services Offered * (Select all that apply)</FormLabel>
                      <div className="grid grid-cols-2 md:grid-cols-3 gap-3 mt-2 max-h-60 overflow-y-auto p-2 border rounded-md">
                        {SERVICES.map((service) => (
                          <div key={service} className="flex items-center space-x-2">
                            <Checkbox
                              id={service}
                              checked={selectedServices.includes(service)}
                              onCheckedChange={() => toggleService(service)}
                              data-testid={`checkbox-service-${service.toLowerCase().replace(/\s+/g, "-")}`}
                            />
                            <label
                              htmlFor={service}
                              className="text-sm font-medium leading-none cursor-pointer"
                            >
                              {service}
                            </label>
                          </div>
                        ))}
                      </div>
                      {form.formState.errors.services && (
                        <p className="text-sm text-destructive mt-2">
                          {form.formState.errors.services.message}
                        </p>
                      )}
                    </div>

                    {/* Address */}
                    <FormField
                      control={form.control}
                      name="address"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Address (Optional)</FormLabel>
                          <FormControl>
                            <div className="relative">
                              <MapPin className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                              <Input
                                placeholder="Street address, building number, etc."
                                className="pl-10"
                                data-testid="input-address"
                                {...field}
                              />
                            </div>
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />

                    {/* Contact Information */}
                    <div className="space-y-4">
                      <h3 className="text-lg font-semibold">Contact Information</h3>
                      
                      {/* WhatsApp Number */}
                      <FormField
                        control={form.control}
                        name="whatsapp"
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
                                  value={field.value}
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
                        name="phone"
                        render={({ field }) => {
                          const countryCode = selectedCountry ? COUNTRY_CODES[selectedCountry] : "";
                          
                          const handlePhoneChange = (value: string | undefined) => {
                            // Phone is optional - allow completely empty
                            if (!value) {
                              field.onChange(value);
                              return;
                            }
                            
                            // If no country selected, allow any value
                            if (!countryCode) {
                              field.onChange(value);
                              return;
                            }
                            
                            // Country is selected and user has entered something - enforce protection
                            // Case 1: Value is too short - force country code
                            if (value.length < countryCode.length) {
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
                                  Phone Number (Optional)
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
                                  value={field.value}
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

                      {/* Email */}
                      <FormField
                        control={form.control}
                        name="email"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>
                              <div className="flex items-center gap-2">
                                <Mail className="w-4 h-4" />
                                Email Address *
                              </div>
                            </FormLabel>
                            <FormControl>
                              <Input
                                type="email"
                                placeholder="business@example.com"
                                data-testid="input-email"
                                {...field}
                              />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                    </div>

                    {/* Social Media */}
                    <div className="space-y-4">
                      <h3 className="text-lg font-semibold">Social Media & Online Presence</h3>
                      
                      <FormField
                        control={form.control}
                        name="facebook"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>
                              <div className="flex items-center gap-2">
                                <Facebook className="w-4 h-4" />
                                Facebook (Optional)
                              </div>
                            </FormLabel>
                            <FormControl>
                              <Input
                                placeholder="https://facebook.com/yourpage"
                                data-testid="input-facebook"
                                {...field}
                              />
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
                            <FormLabel>
                              <div className="flex items-center gap-2">
                                <Instagram className="w-4 h-4" />
                                Instagram (Optional)
                              </div>
                            </FormLabel>
                            <FormControl>
                              <Input
                                placeholder="https://instagram.com/yourpage"
                                data-testid="input-instagram"
                                {...field}
                              />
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
                            <FormLabel>
                              <div className="flex items-center gap-2">
                                <Twitter className="w-4 h-4" />
                                X (formerly Twitter) (Optional)
                              </div>
                            </FormLabel>
                            <FormControl>
                              <Input
                                placeholder="https://x.com/yourhandle"
                                data-testid="input-twitter"
                                {...field}
                              />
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
                            <FormLabel>
                              <div className="flex items-center gap-2">
                                <Youtube className="w-4 h-4" />
                                YouTube (Optional)
                              </div>
                            </FormLabel>
                            <FormControl>
                              <Input
                                placeholder="https://youtube.com/channel/..."
                                data-testid="input-youtube"
                                {...field}
                              />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />

                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <FormField
                          control={form.control}
                          name="googleMapUrl"
                          render={({ field }) => (
                            <FormItem>
                              <FormLabel>
                                <div className="flex items-center gap-2">
                                  <Map className="w-4 h-4" />
                                  Google Maps URL *
                                </div>
                              </FormLabel>
                              <FormControl>
                                <Input
                                  placeholder="https://maps.google.com/..."
                                  data-testid="input-google-map"
                                  {...field}
                                />
                              </FormControl>
                              <FormDescription>
                                Paste your Google Maps link here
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
                              <FormLabel>
                                <div className="flex items-center gap-2">
                                  <Star className="w-4 h-4" />
                                  Google Maps Rating (Optional)
                                </div>
                              </FormLabel>
                              <FormControl>
                                <Input
                                  type="number"
                                  step="0.1"
                                  min="0"
                                  max="5"
                                  placeholder="4.5"
                                  data-testid="input-google-map-rating"
                                  {...field}
                                />
                              </FormControl>
                              <FormDescription>
                                Enter rating from 0 to 5 (e.g., 4.5)
                              </FormDescription>
                              <FormMessage />
                            </FormItem>
                          )}
                        />
                      </div>
                    </div>
                  </div>
                )}

                {/* Step 2: Verify Information */}
                {currentStep === 2 && (
                  <div className="space-y-6">
                    <div className="bg-muted p-6 rounded-lg space-y-4">
                      <div>
                        <h3 className="font-semibold mb-2">Business Details</h3>
                        <p className="text-sm"><strong>Name:</strong> {form.getValues("name")}</p>
                        <p className="text-sm"><strong>Categories:</strong> {selectedCategories.join(", ")}</p>
                        <p className="text-sm"><strong>Services:</strong> {selectedServices.join(", ")}</p>
                      </div>

                      <div>
                        <h3 className="font-semibold mb-2">Location</h3>
                        <p className="text-sm"><strong>Country:</strong> {form.getValues("country")}</p>
                        <p className="text-sm"><strong>City:</strong> {form.getValues("city")}</p>
                        {form.getValues("address") && (
                          <p className="text-sm"><strong>Address:</strong> {form.getValues("address")}</p>
                        )}
                      </div>

                      <div>
                        <h3 className="font-semibold mb-2">Contact Information</h3>
                        <p className="text-sm"><strong>Email:</strong> {form.getValues("email")}</p>
                        {form.getValues("whatsapp") && (
                          <p className="text-sm"><strong>WhatsApp:</strong> {form.getValues("whatsapp")}</p>
                        )}
                        {form.getValues("phone") && (
                          <p className="text-sm"><strong>Phone:</strong> {form.getValues("phone")}</p>
                        )}
                      </div>

                      {(form.getValues("facebook") || form.getValues("instagram") || 
                        form.getValues("twitter") || form.getValues("youtube") || 
                        form.getValues("googleMapUrl")) && (
                        <div>
                          <h3 className="font-semibold mb-2">Online Presence</h3>
                          {form.getValues("facebook") && (
                            <p className="text-sm"><strong>Facebook:</strong> {form.getValues("facebook")}</p>
                          )}
                          {form.getValues("instagram") && (
                            <p className="text-sm"><strong>Instagram:</strong> {form.getValues("instagram")}</p>
                          )}
                          {form.getValues("twitter") && (
                            <p className="text-sm"><strong>X:</strong> {form.getValues("twitter")}</p>
                          )}
                          {form.getValues("youtube") && (
                            <p className="text-sm"><strong>YouTube:</strong> {form.getValues("youtube")}</p>
                          )}
                          {form.getValues("googleMapUrl") && (
                            <p className="text-sm"><strong>Google Maps:</strong> {form.getValues("googleMapUrl")}</p>
                          )}
                          {form.getValues("googleMapRating") && (
                            <p className="text-sm"><strong>Google Maps Rating:</strong> {form.getValues("googleMapRating")}</p>
                          )}
                        </div>
                      )}
                    </div>

                    {Object.keys(form.formState.errors).length > 0 && (
                      <div className="bg-destructive/10 border border-destructive p-4 rounded-lg">
                        <div className="flex items-start gap-2">
                          <AlertCircle className="w-5 h-5 text-destructive mt-0.5" />
                          <div>
                            <h3 className="font-semibold text-destructive">Please fix the following errors:</h3>
                            <ul className="list-disc list-inside text-sm text-destructive mt-2">
                              {Object.entries(form.formState.errors).map(([key, error]) => (
                                <li key={key}>{error?.message}</li>
                              ))}
                            </ul>
                          </div>
                        </div>
                      </div>
                    )}
                  </div>
                )}

                {/* Step 3: Confirm Contact */}
                {currentStep === 3 && (
                  <div className="space-y-6">
                    <div className="bg-primary/10 border border-primary p-6 rounded-lg">
                      <div className="flex items-start gap-3">
                        <CheckCircle className="w-6 h-6 text-primary mt-0.5" />
                        <div className="flex-1">
                          <h3 className="font-semibold text-lg mb-4">
                            Please confirm that your contact details are correct before submitting
                          </h3>
                          
                          <div className="space-y-3">
                            <div className="flex items-center gap-2">
                              <Mail className="w-5 h-5 text-primary" />
                              <div>
                                <p className="text-sm font-medium">Email Address</p>
                                <p className="text-sm">{form.getValues("email")}</p>
                              </div>
                            </div>

                            {form.getValues("whatsapp") && (
                              <div className="flex items-center gap-2">
                                <SiWhatsapp className="w-5 h-5 text-primary" />
                                <div>
                                  <p className="text-sm font-medium">WhatsApp Number</p>
                                  <p className="text-sm">{form.getValues("whatsapp")}</p>
                                </div>
                              </div>
                            )}

                            {form.getValues("phone") && (
                              <div className="flex items-center gap-2">
                                <Phone className="w-5 h-5 text-primary" />
                                <div>
                                  <p className="text-sm font-medium">Phone Number</p>
                                  <p className="text-sm">{form.getValues("phone")}</p>
                                </div>
                              </div>
                            )}
                          </div>

                          <p className="text-sm text-muted-foreground mt-4">
                            We will use these contact details to verify your business listing.
                            Make sure they are accurate.
                          </p>
                        </div>
                      </div>
                    </div>
                  </div>
                )}

                {/* Navigation Buttons */}
                <div className="flex justify-between pt-4">
                  {currentStep > 1 ? (
                    <Button
                      type="button"
                      variant="outline"
                      onClick={handleBack}
                      data-testid="button-back"
                    >
                      Back
                    </Button>
                  ) : (
                    <div />
                  )}

                  {currentStep < 3 ? (
                    <Button
                      type="button"
                      onClick={handleNext}
                      data-testid="button-next"
                    >
                      Next
                    </Button>
                  ) : (
                    <Button
                      type="submit"
                      disabled={createBusinessMutation.isPending}
                      data-testid="button-submit-business"
                    >
                      {createBusinessMutation.isPending ? "Submitting..." : "Submit Listing"}
                    </Button>
                  )}
                </div>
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
              Your business listing has been successfully submitted for review. You will be notified once it's approved and published on Gulf Pet Hub.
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
