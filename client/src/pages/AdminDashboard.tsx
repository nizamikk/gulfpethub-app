import { useState, useEffect } from "react";
import { useQuery, useMutation } from "@tanstack/react-query";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { CheckCircle, XCircle, MapPin, Phone, Mail, AlertTriangle } from "lucide-react";
import { SiWhatsapp } from "react-icons/si";
import { useToast } from "@/hooks/use-toast";
import { queryClient, apiRequest } from "@/lib/queryClient";
import { useLocation } from "wouter";
import type { Business, Pet } from "@shared/schema";

export default function AdminDashboard() {
  const { toast } = useToast();
  const [activeTab, setActiveTab] = useState("businesses");
  const [, navigate] = useLocation();

  // Fetch businesses by status
  const { data: businesses = [], isLoading: loadingBusinesses, error: businessError } = useQuery<Business[]>({
    queryKey: ['/api/admin/businesses'],
  });

  // Fetch pets by status
  const { data: pets = [], isLoading: loadingPets, error: petsError } = useQuery<Pet[]>({
    queryKey: ['/api/admin/pets'],
  });

  // Redirect if not authorized (403 error)
  useEffect(() => {
    const error = businessError || petsError;
    if (error && error.message.includes("403")) {
      toast({
        title: "Access Denied",
        description: "You don't have admin privileges",
        variant: "destructive",
      });
      navigate("/");
    }
  }, [businessError, petsError, navigate, toast]);

  // Mutation to update business status
  const updateBusinessStatus = useMutation({
    mutationFn: async ({ id, status }: { id: string; status: string }) => {
      return await apiRequest('PATCH', `/api/admin/businesses/${id}/status`, { status });
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['/api/admin/businesses'] });
      toast({
        title: "Success",
        description: "Business status updated successfully",
      });
    },
    onError: () => {
      toast({
        title: "Error",
        description: "Failed to update business status",
        variant: "destructive",
      });
    },
  });

  // Mutation to update pet status
  const updatePetStatus = useMutation({
    mutationFn: async ({ id, status }: { id: string; status: string }) => {
      return await apiRequest('PATCH', `/api/admin/pets/${id}/status`, { status });
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['/api/admin/pets'] });
      toast({
        title: "Success",
        description: "Pet listing status updated successfully",
      });
    },
    onError: () => {
      toast({
        title: "Error",
        description: "Failed to update pet status",
        variant: "destructive",
      });
    },
  });

  const getStatusBadge = (status: string) => {
    switch (status) {
      case "pending":
        return <Badge variant="secondary" data-testid={`badge-status-pending`}>Pending Review</Badge>;
      case "approved":
        return <Badge variant="default" data-testid={`badge-status-approved`}>Approved</Badge>;
      case "deactivated":
        return <Badge variant="outline" data-testid={`badge-status-deactivated`}>Deactivated</Badge>;
      default:
        return <Badge variant="secondary">{status}</Badge>;
    }
  };

  const pendingBusinesses = businesses.filter(b => b.status === "pending");
  const approvedBusinesses = businesses.filter(b => b.status === "approved");
  const deactivatedBusinesses = businesses.filter(b => b.status === "deactivated");

  const pendingPets = pets.filter(p => p.status === "pending");
  const approvedPets = pets.filter(p => p.status === "approved");
  const deactivatedPets = pets.filter(p => p.status === "deactivated");

  return (
    <div className="min-h-screen bg-background">
      <div className="max-w-7xl mx-auto px-4 py-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold mb-2" data-testid="heading-admin-dashboard">Admin Dashboard</h1>
          <p className="text-muted-foreground">Manage business and pet listings</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
          <Card>
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground">Pending Businesses</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold" data-testid="count-pending-businesses">{pendingBusinesses.length}</div>
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground">Pending Pets</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold" data-testid="count-pending-pets">{pendingPets.length}</div>
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground">Total Approved</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold" data-testid="count-total-approved">{approvedBusinesses.length + approvedPets.length}</div>
            </CardContent>
          </Card>
        </div>

        <Tabs value={activeTab} onValueChange={setActiveTab}>
          <TabsList className="mb-4">
            <TabsTrigger value="businesses" data-testid="tab-businesses">
              Business Listings ({businesses.length})
            </TabsTrigger>
            <TabsTrigger value="pets" data-testid="tab-pets">
              Pet Listings ({pets.length})
            </TabsTrigger>
          </TabsList>

          <TabsContent value="businesses">
            {loadingBusinesses ? (
              <div className="text-center py-8">Loading businesses...</div>
            ) : businesses.length === 0 ? (
              <Card>
                <CardContent className="py-8 text-center text-muted-foreground">
                  No business listings yet
                </CardContent>
              </Card>
            ) : (
              <div className="space-y-4">
                {businesses.map((business) => {
                  const categories = Array.isArray(business.category) ? business.category : (business.category ? [business.category as any] : []);
                  
                  return (
                  <Card key={business.id} data-testid={`card-business-${business.id}`}>
                    <CardHeader>
                      <div className="flex items-start justify-between">
                        <div>
                          <CardTitle className="mb-2" data-testid={`text-business-name-${business.id}`}>{business.name}</CardTitle>
                          <div className="flex flex-wrap gap-2 mb-2">
                            {categories.map((cat) => (
                              <Badge key={cat} variant="outline" data-testid={`badge-category-${business.id}`}>{cat}</Badge>
                            ))}
                            {getStatusBadge(business.status)}
                          </div>
                        </div>
                      </div>
                    </CardHeader>
                    <CardContent>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
                        <div className="space-y-2 text-sm">
                          <div className="flex items-center gap-2">
                            <MapPin className="w-4 h-4 text-muted-foreground" />
                            <span data-testid={`text-location-${business.id}`}>{business.city}, {business.country}</span>
                          </div>
                          {business.whatsapp && (
                            <div className="flex items-center gap-2">
                              <SiWhatsapp className="w-4 h-4 text-muted-foreground" />
                              <span data-testid={`text-whatsapp-${business.id}`}>{business.whatsapp}</span>
                            </div>
                          )}
                          {business.phone && (
                            <div className="flex items-center gap-2">
                              <Phone className="w-4 h-4 text-muted-foreground" />
                              <span data-testid={`text-phone-${business.id}`}>{business.phone}</span>
                            </div>
                          )}
                          {business.email && (
                            <div className="flex items-center gap-2">
                              <Mail className="w-4 h-4 text-muted-foreground" />
                              <span data-testid={`text-email-${business.id}`}>{business.email}</span>
                            </div>
                          )}
                        </div>
                        <div>
                          <div className="text-sm text-muted-foreground mb-1">Services:</div>
                          <div className="flex flex-wrap gap-1">
                            {business.services.map((service) => (
                              <Badge key={service} variant="secondary" className="text-xs">
                                {service}
                              </Badge>
                            ))}
                          </div>
                        </div>
                      </div>
                      {business.status === "pending" && (
                        <div className="flex gap-2">
                          <Button
                            onClick={() => updateBusinessStatus.mutate({ id: business.id, status: "approved" })}
                            disabled={updateBusinessStatus.isPending}
                            className="flex-1"
                            data-testid={`button-approve-business-${business.id}`}
                          >
                            <CheckCircle className="w-4 h-4 mr-2" />
                            Approve
                          </Button>
                          <Button
                            onClick={() => updateBusinessStatus.mutate({ id: business.id, status: "deactivated" })}
                            disabled={updateBusinessStatus.isPending}
                            variant="destructive"
                            className="flex-1"
                            data-testid={`button-reject-business-${business.id}`}
                          >
                            <XCircle className="w-4 h-4 mr-2" />
                            Reject
                          </Button>
                        </div>
                      )}
                      {business.status === "approved" && (
                        <div className="flex gap-2">
                          <Button
                            onClick={() => updateBusinessStatus.mutate({ id: business.id, status: "deactivated" })}
                            disabled={updateBusinessStatus.isPending}
                            variant="outline"
                            data-testid={`button-deactivate-business-${business.id}`}
                          >
                            <XCircle className="w-4 h-4 mr-2" />
                            Deactivate
                          </Button>
                        </div>
                      )}
                      {business.status === "deactivated" && business.deactivatedReason && (
                        <div className="text-sm text-muted-foreground mt-2">
                          Deactivation Reason: {business.deactivatedReason}
                        </div>
                      )}
                    </CardContent>
                  </Card>
                  );
                })}
              </div>
            )}
          </TabsContent>

          <TabsContent value="pets">
            {loadingPets ? (
              <div className="text-center py-8">Loading pets...</div>
            ) : pets.length === 0 ? (
              <Card>
                <CardContent className="py-8 text-center text-muted-foreground">
                  No pet listings yet
                </CardContent>
              </Card>
            ) : (
              <div className="space-y-4">
                {pets.map((pet) => (
                  <Card key={pet.id} data-testid={`card-pet-${pet.id}`}>
                    <CardHeader>
                      <div className="flex items-start justify-between">
                        <div>
                          <CardTitle className="mb-2" data-testid={`text-pet-name-${pet.id}`}>{pet.name}</CardTitle>
                          <div className="flex gap-2 mb-2">
                            <Badge variant="outline" data-testid={`badge-type-${pet.id}`}>{pet.type}</Badge>
                            <Badge variant="outline">{pet.breed}</Badge>
                            {getStatusBadge(pet.status)}
                          </div>
                        </div>
                      </div>
                    </CardHeader>
                    <CardContent>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
                        <div className="space-y-2 text-sm">
                          <div className="flex items-center gap-2">
                            <MapPin className="w-4 h-4 text-muted-foreground" />
                            <span data-testid={`text-pet-location-${pet.id}`}>{pet.city}, {pet.country}</span>
                          </div>
                          <div>
                            <span className="font-semibold" data-testid={`text-pet-price-${pet.id}`}>{pet.price}</span>
                            <span className="text-muted-foreground ml-2">({pet.listingType})</span>
                          </div>
                          {pet.age && (
                            <div className="text-muted-foreground">Age: {pet.age}</div>
                          )}
                        </div>
                        <div className="space-y-2 text-sm">
                          {pet.contactWhatsapp && (
                            <div className="flex items-center gap-2">
                              <SiWhatsapp className="w-4 h-4 text-muted-foreground" />
                              <span>{pet.contactWhatsapp}</span>
                            </div>
                          )}
                          {pet.contactPhone && (
                            <div className="flex items-center gap-2">
                              <Phone className="w-4 h-4 text-muted-foreground" />
                              <span>{pet.contactPhone}</span>
                            </div>
                          )}
                          {pet.contactEmail && (
                            <div className="flex items-center gap-2">
                              <Mail className="w-4 h-4 text-muted-foreground" />
                              <span>{pet.contactEmail}</span>
                            </div>
                          )}
                        </div>
                      </div>
                      {pet.status === "pending" && (
                        <div className="flex gap-2">
                          <Button
                            onClick={() => updatePetStatus.mutate({ id: pet.id, status: "approved" })}
                            disabled={updatePetStatus.isPending}
                            className="flex-1"
                            data-testid={`button-approve-pet-${pet.id}`}
                          >
                            <CheckCircle className="w-4 h-4 mr-2" />
                            Approve
                          </Button>
                          <Button
                            onClick={() => updatePetStatus.mutate({ id: pet.id, status: "deactivated" })}
                            disabled={updatePetStatus.isPending}
                            variant="destructive"
                            className="flex-1"
                            data-testid={`button-reject-pet-${pet.id}`}
                          >
                            <XCircle className="w-4 h-4 mr-2" />
                            Reject
                          </Button>
                        </div>
                      )}
                      {pet.status === "approved" && (
                        <div className="flex gap-2">
                          <Button
                            onClick={() => updatePetStatus.mutate({ id: pet.id, status: "deactivated" })}
                            disabled={updatePetStatus.isPending}
                            variant="outline"
                            data-testid={`button-deactivate-pet-${pet.id}`}
                          >
                            <XCircle className="w-4 h-4 mr-2" />
                            Deactivate
                          </Button>
                        </div>
                      )}
                      {pet.status === "deactivated" && pet.deactivatedReason && (
                        <div className="text-sm text-muted-foreground mt-2">
                          Deactivation Reason: {pet.deactivatedReason}
                        </div>
                      )}
                    </CardContent>
                  </Card>
                ))}
              </div>
            )}
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}
