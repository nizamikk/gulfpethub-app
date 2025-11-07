import { useEffect, useState } from "react";
import { useQuery, useMutation } from "@tanstack/react-query";
import { apiRequest, queryClient } from "@/lib/queryClient";
import { useAuth } from "@/hooks/useAuth";
import { useToast } from "@/hooks/use-toast";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Building2, PawPrint, MapPin, Phone, Mail, Eye, EyeOff, Edit } from "lucide-react";
import type { Business, Pet } from "@shared/schema";
import { Link } from "wouter";

type BusinessWithStatus = Business;
type PetWithStatus = Pet;

export default function Dashboard() {
  const { toast } = useToast();
  const { user, isAuthenticated, isLoading: authLoading } = useAuth();
  const [deactivateDialogOpen, setDeactivateDialogOpen] = useState(false);
  const [selectedListing, setSelectedListing] = useState<{
    type: "business" | "pet";
    id: string;
    name: string;
  } | null>(null);
  const [deactivationReason, setDeactivationReason] = useState<string>("");

  // Redirect to login if not authenticated
  useEffect(() => {
    if (!authLoading && !isAuthenticated) {
      toast({
        title: "Authentication Required",
        description: "Please log in to view your dashboard.",
        variant: "destructive",
      });
      setTimeout(() => {
        window.location.href = "/api/login";
      }, 500);
    }
  }, [isAuthenticated, authLoading, toast]);

  // Fetch user's businesses
  const { data: businesses, isLoading: businessesLoading } = useQuery<BusinessWithStatus[]>({
    queryKey: ["/api/user/businesses"],
    enabled: isAuthenticated,
  });

  // Fetch user's pets
  const { data: pets, isLoading: petsLoading } = useQuery<PetWithStatus[]>({
    queryKey: ["/api/user/pets"],
    enabled: isAuthenticated,
  });

  // Deactivate business mutation
  const deactivateBusinessMutation = useMutation({
    mutationFn: async ({ id, reason }: { id: string; reason: string }) => {
      return await apiRequest("PATCH", `/api/businesses/${id}/status`, { 
        status: "deactivated",
        deactivatedReason: reason 
      });
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/user/businesses"] });
      toast({
        title: "Success",
        description: "Business listing has been deactivated.",
      });
      setDeactivateDialogOpen(false);
      setSelectedListing(null);
      setDeactivationReason("");
    },
    onError: () => {
      toast({
        title: "Error",
        description: "Failed to deactivate listing. Please try again.",
        variant: "destructive",
      });
    },
  });

  // Deactivate pet mutation
  const deactivatePetMutation = useMutation({
    mutationFn: async ({ id, reason }: { id: string; reason: string }) => {
      return await apiRequest("PATCH", `/api/pets/${id}/status`, { 
        status: "deactivated",
        deactivatedReason: reason 
      });
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/user/pets"] });
      toast({
        title: "Success",
        description: "Pet listing has been deactivated.",
      });
      setDeactivateDialogOpen(false);
      setSelectedListing(null);
      setDeactivationReason("");
    },
    onError: () => {
      toast({
        title: "Error",
        description: "Failed to deactivate listing. Please try again.",
        variant: "destructive",
      });
    },
  });

  const handleDeactivateClick = (type: "business" | "pet", id: string, name: string) => {
    setSelectedListing({ type, id, name });
    setDeactivateDialogOpen(true);
  };

  const handleDeactivateConfirm = () => {
    if (!selectedListing || !deactivationReason) {
      toast({
        title: "Error",
        description: "Please select a reason for deactivation.",
        variant: "destructive",
      });
      return;
    }

    if (selectedListing.type === "business") {
      deactivateBusinessMutation.mutate({
        id: selectedListing.id,
        reason: deactivationReason,
      });
    } else {
      deactivatePetMutation.mutate({
        id: selectedListing.id,
        reason: deactivationReason,
      });
    }
  };

  const getStatusBadge = (status: string) => {
    switch (status) {
      case "pending":
        return <Badge variant="outline" className="bg-yellow-50 text-yellow-700 dark:bg-yellow-900/20 dark:text-yellow-400" data-testid={`badge-status-pending`}>Pending Review</Badge>;
      case "approved":
        return <Badge variant="outline" className="bg-green-50 text-green-700 dark:bg-green-900/20 dark:text-green-400" data-testid={`badge-status-approved`}>Approved</Badge>;
      case "deactivated":
        return <Badge variant="outline" className="bg-gray-50 text-gray-700 dark:bg-gray-900/20 dark:text-gray-400" data-testid={`badge-status-deactivated`}>Deactivated</Badge>;
      default:
        return <Badge variant="outline" data-testid={`badge-status-unknown`}>{status}</Badge>;
    }
  };

  // Show loading while checking authentication
  if (authLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <p className="text-muted-foreground">Loading...</p>
      </div>
    );
  }

  // Don't render if not authenticated
  if (!isAuthenticated) {
    return null;
  }

  return (
    <div className="min-h-screen bg-background">
      <div className="max-w-6xl mx-auto px-4 py-12">
        <div className="mb-8">
          <h1 className="text-4xl font-bold mb-2">My Listings</h1>
          <p className="text-muted-foreground">
            Manage your business and pet listings
          </p>
        </div>

        <Tabs defaultValue="businesses" className="space-y-6">
          <TabsList data-testid="tabs-dashboard">
            <TabsTrigger value="businesses" data-testid="tab-businesses">
              <Building2 className="w-4 h-4 mr-2" />
              Business Listings ({businesses?.length || 0})
            </TabsTrigger>
            <TabsTrigger value="pets" data-testid="tab-pets">
              <PawPrint className="w-4 h-4 mr-2" />
              Pet Listings ({pets?.length || 0})
            </TabsTrigger>
          </TabsList>

          <TabsContent value="businesses" className="space-y-4">
            {businessesLoading ? (
              <div className="text-center py-8">
                <p className="text-muted-foreground">Loading...</p>
              </div>
            ) : businesses && businesses.length > 0 ? (
              <div className="grid gap-4">
                {businesses.map((business) => {
                  const categories = Array.isArray(business.category) ? business.category : (business.category ? [business.category as any] : []);
                  
                  return (
                  <Card key={business.id} data-testid={`card-business-${business.id}`}>
                    <CardHeader>
                      <div className="flex items-start justify-between gap-4">
                        <div className="flex-1">
                          <CardTitle className="flex items-center gap-2">
                            {business.name}
                            {getStatusBadge(business.status || "pending")}
                          </CardTitle>
                          <CardDescription className="mt-2 flex flex-wrap gap-2">
                            {categories.map((cat) => (
                              <span key={cat} className="inline-block px-2 py-1 rounded-md bg-primary/10 text-primary text-sm">
                                {cat}
                              </span>
                            ))}
                          </CardDescription>
                        </div>
                        <div className="flex gap-2">
                          {business.status !== "deactivated" && (
                            <>
                              <Link href={`/edit-business/${business.id}`}>
                                <Button
                                  variant="outline"
                                  size="sm"
                                  data-testid={`button-edit-business-${business.id}`}
                                >
                                  <Edit className="w-4 h-4 mr-2" />
                                  Edit
                                </Button>
                              </Link>
                              <Button
                                variant="outline"
                                size="sm"
                                onClick={() =>
                                  handleDeactivateClick("business", business.id, business.name)
                                }
                                data-testid={`button-deactivate-business-${business.id}`}
                              >
                                <EyeOff className="w-4 h-4 mr-2" />
                                Deactivate
                              </Button>
                            </>
                          )}
                        </div>
                      </div>
                    </CardHeader>
                    <CardContent className="space-y-3">
                      <div className="flex items-center gap-2 text-sm text-muted-foreground">
                        <MapPin className="w-4 h-4" />
                        {business.city}, {business.country}
                      </div>
                      {business.whatsapp && (
                        <div className="flex items-center gap-2 text-sm text-muted-foreground">
                          <Phone className="w-4 h-4" />
                          WhatsApp: {business.whatsapp}
                        </div>
                      )}
                      {business.email && (
                        <div className="flex items-center gap-2 text-sm text-muted-foreground">
                          <Mail className="w-4 h-4" />
                          {business.email}
                        </div>
                      )}
                      {business.status === "deactivated" && business.deactivatedReason && (
                        <div className="mt-4 p-3 rounded-md bg-muted">
                          <p className="text-sm font-medium">Deactivation Reason:</p>
                          <p className="text-sm text-muted-foreground capitalize">
                            {business.deactivatedReason.replace(/_/g, " ")}
                          </p>
                        </div>
                      )}
                    </CardContent>
                  </Card>
                  );
                })}
              </div>
            ) : (
              <Card>
                <CardContent className="text-center py-12">
                  <Building2 className="w-12 h-12 mx-auto mb-4 text-muted-foreground" />
                  <p className="text-muted-foreground mb-4">You haven't listed any businesses yet.</p>
                  <Button onClick={() => (window.location.href = "/submit-listing")} data-testid="button-create-business">
                    List Your Business
                  </Button>
                </CardContent>
              </Card>
            )}
          </TabsContent>

          <TabsContent value="pets" className="space-y-4">
            {petsLoading ? (
              <div className="text-center py-8">
                <p className="text-muted-foreground">Loading...</p>
              </div>
            ) : pets && pets.length > 0 ? (
              <div className="grid gap-4">
                {pets.map((pet) => (
                  <Card key={pet.id} data-testid={`card-pet-${pet.id}`}>
                    <CardHeader>
                      <div className="flex items-start justify-between gap-4">
                        <div className="flex-1">
                          <CardTitle className="flex items-center gap-2">
                            {pet.name}
                            {getStatusBadge(pet.status || "pending")}
                          </CardTitle>
                          <CardDescription className="mt-2">
                            <span className="inline-block px-2 py-1 rounded-md bg-primary/10 text-primary text-sm capitalize">
                              {pet.type} • {pet.listingType}
                            </span>
                          </CardDescription>
                        </div>
                        <div className="flex gap-2">
                          {pet.status !== "deactivated" && (
                            <>
                              <Link href={`/edit-pet/${pet.id}`}>
                                <Button
                                  variant="outline"
                                  size="sm"
                                  data-testid={`button-edit-pet-${pet.id}`}
                                >
                                  <Edit className="w-4 h-4 mr-2" />
                                  Edit
                                </Button>
                              </Link>
                              <Button
                                variant="outline"
                                size="sm"
                                onClick={() => handleDeactivateClick("pet", pet.id, pet.name)}
                                data-testid={`button-deactivate-pet-${pet.id}`}
                              >
                                <EyeOff className="w-4 h-4 mr-2" />
                                Deactivate
                              </Button>
                            </>
                          )}
                        </div>
                      </div>
                    </CardHeader>
                    <CardContent className="space-y-3">
                      <div className="flex items-center gap-2 text-sm text-muted-foreground">
                        Breed: {pet.breed || "Not specified"}
                      </div>
                      <div className="flex items-center gap-2 text-sm text-muted-foreground">
                        Age: {pet.age || "Not specified"}
                      </div>
                      {pet.price && (
                        <div className="flex items-center gap-2 text-sm font-medium">
                          Price: {pet.price}
                        </div>
                      )}
                      <div className="flex items-center gap-2 text-sm text-muted-foreground">
                        <MapPin className="w-4 h-4" />
                        {pet.city}, {pet.country}
                      </div>
                      {pet.status === "deactivated" && pet.deactivatedReason && (
                        <div className="mt-4 p-3 rounded-md bg-muted">
                          <p className="text-sm font-medium">Deactivation Reason:</p>
                          <p className="text-sm text-muted-foreground capitalize">
                            {pet.deactivatedReason.replace(/_/g, " ")}
                          </p>
                        </div>
                      )}
                    </CardContent>
                  </Card>
                ))}
              </div>
            ) : (
              <Card>
                <CardContent className="text-center py-12">
                  <PawPrint className="w-12 h-12 mx-auto mb-4 text-muted-foreground" />
                  <p className="text-muted-foreground mb-4">You haven't listed any pets yet.</p>
                  <Button onClick={() => (window.location.href = "/submit-pet")} data-testid="button-create-pet">
                    List Your Pet
                  </Button>
                </CardContent>
              </Card>
            )}
          </TabsContent>
        </Tabs>
      </div>

      <AlertDialog open={deactivateDialogOpen} onOpenChange={setDeactivateDialogOpen}>
        <AlertDialogContent data-testid="dialog-deactivate">
          <AlertDialogHeader>
            <AlertDialogTitle>Deactivate Listing</AlertDialogTitle>
            <AlertDialogDescription>
              Are you sure you want to deactivate "{selectedListing?.name}"? This will remove it from public view.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <div className="my-4">
            <label className="text-sm font-medium mb-2 block">
              Reason for deactivation <span className="text-destructive">*</span>
            </label>
            <Select value={deactivationReason} onValueChange={setDeactivationReason}>
              <SelectTrigger data-testid="select-deactivation-reason">
                <SelectValue placeholder="Select a reason" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="sold_via_website" data-testid="reason-sold">Sold via Website</SelectItem>
                <SelectItem value="no_response" data-testid="reason-no-response">No Response</SelectItem>
                <SelectItem value="other" data-testid="reason-other">Other</SelectItem>
              </SelectContent>
            </Select>
          </div>
          <AlertDialogFooter>
            <AlertDialogCancel data-testid="button-cancel-deactivate">Cancel</AlertDialogCancel>
            <AlertDialogAction
              onClick={handleDeactivateConfirm}
              disabled={!deactivationReason || deactivateBusinessMutation.isPending || deactivatePetMutation.isPending}
              data-testid="button-confirm-deactivate"
            >
              {(deactivateBusinessMutation.isPending || deactivatePetMutation.isPending) ? "Deactivating..." : "Deactivate"}
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </div>
  );
}
