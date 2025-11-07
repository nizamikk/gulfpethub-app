import Hero from "@/components/Hero";
import CategoryCard from "@/components/CategoryCard";
import BusinessCard from "@/components/BusinessCard";
import FeaturedBusinessCard from "@/components/FeaturedBusinessCard";
import PetCard from "@/components/PetCard";
import { Button } from "@/components/ui/button";
import { Store, Stethoscope, Scissors, GraduationCap, Home as HomeIcon, Beef } from "lucide-react";
import { Link, useLocation } from "wouter";
import { useQuery } from "@tanstack/react-query";
import petShopImage from "@assets/generated_images/Pet_shop_business_listing_c2d10789.png";
import clinicImage from "@assets/generated_images/Veterinary_clinic_business_listing_41e51666.png";
import groomingImage from "@assets/generated_images/Pet_grooming_business_listing_03e82a28.png";
import goldenImage from "@assets/generated_images/Pet_listing_golden_retriever_e9aeb107.png";
import persianImage from "@assets/generated_images/Pet_listing_Persian_cat_3b671091.png";
import britishImage from "@assets/generated_images/Pet_listing_British_Shorthair_f5eb8792.png";
import labradorImage from "@assets/generated_images/Pet_listing_Labrador_puppy_efead525.png";

export default function Home() {
  const [, setLocation] = useLocation();
  const { data: categoryCounts = {} } = useQuery<Record<string, number>>({
    queryKey: ["/api/category-counts"],
  });

  const categories = [
    { 
      icon: Store, 
      title: "Pet Shops", 
      count: categoryCounts["Pet Shop"] || 0, 
      dbCategory: "Pet Shop",
      description: "Complete pet supplies, food, toys, and accessories for all your pet needs."
    },
    { 
      icon: Stethoscope, 
      title: "Veterinary", 
      count: categoryCounts["Veterinary"] || 0, 
      dbCategory: "Veterinary",
      description: "Professional veterinary care, surgery, and emergency services for your pets."
    },
    { 
      icon: Scissors, 
      title: "Pet Grooming", 
      count: categoryCounts["Grooming"] || 0, 
      dbCategory: "Grooming",
      description: "Professional grooming services to keep your pets clean and healthy."
    },
    { 
      icon: GraduationCap, 
      title: "Pet Training", 
      count: categoryCounts["Training"] || 0, 
      dbCategory: "Training",
      description: "Expert pet training and behavioral consultation services."
    },
    { 
      icon: HomeIcon, 
      title: "Pet Boarding", 
      count: categoryCounts["Boarding"] || 0, 
      dbCategory: "Boarding",
      description: "Safe and comfortable boarding facilities for your pets."
    },
    { 
      icon: Beef, 
      title: "Farm Veterinary", 
      count: categoryCounts["Cattle Care"] || 0, 
      dbCategory: "Cattle Care",
      description: "Specialized veterinary services for livestock and farm animals."
    },
  ];

  const featuredBusinesses = [
    {
      name: "Paws & Claws Pet Shop",
      city: "Dubai",
      country: "UAE",
      category: ["Pet Shop"],
      services: ["Pet Food", "Accessories", "Toys", "Grooming Supplies"],
      whatsapp: "971501234567",
      phone: "+971 4 123 4567",
      email: "info@pawsandclaws.ae",
      rating: 4.8,
      reviewCount: 124,
      image: petShopImage,
    },
    {
      name: "Gulf Veterinary Clinic",
      city: "Muscat",
      country: "Oman",
      category: ["Veterinary"],
      services: ["Surgery", "Vaccinations", "Check-ups", "Emergency Care", "Dental"],
      whatsapp: "96891234567",
      phone: "+968 9123 4567",
      email: "contact@gulfvet.om",
      rating: 4.9,
      reviewCount: 89,
      image: clinicImage,
    },
    {
      name: "Pampered Paws Grooming",
      city: "Riyadh",
      country: "Saudi Arabia",
      category: ["Grooming"],
      services: ["Bath & Brush", "Haircut", "Nail Trim", "Spa Treatment"],
      whatsapp: "966501234567",
      phone: "+966 50 123 4567",
      email: "hello@pamperedpaws.sa",
      rating: 4.7,
      reviewCount: 67,
      image: groomingImage,
    },
  ];

  const featuredPets = [
    {
      id: "featured-1",
      name: "Luna",
      breed: "Persian Cat",
      price: "550 AED",
      city: "Dubai",
      country: "UAE",
      image: persianImage,
      type: "sale" as const,
      listingType: "sale" as const,
    },
    {
      id: "featured-2",
      name: "Max",
      breed: "Golden Retriever",
      price: "Free",
      city: "Salalah",
      country: "Oman",
      image: goldenImage,
      type: "adoption" as const,
      listingType: "adoption" as const,
    },
    {
      id: "featured-3",
      name: "Coco",
      breed: "African Grey Parrot",
      price: "3000 SAR",
      city: "Riyadh",
      country: "Saudi Arabia",
      image: britishImage,
      type: "sale" as const,
      listingType: "sale" as const,
    },
    {
      id: "featured-4",
      name: "Bella",
      breed: "Holland Lop Rabbit",
      price: "180 QAR",
      city: "Doha",
      country: "Qatar",
      image: labradorImage,
      type: "sale" as const,
      listingType: "sale" as const,
    },
  ];

  return (
    <div>
      <Hero />

      <section className="py-16 max-w-7xl mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Browse by Category</h2>
          <p className="text-muted-foreground text-lg">Find exactly what you need for your beloved pets across the Gulf</p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
          {categories.map((category) => (
            <CategoryCard
              key={category.title}
              icon={category.icon}
              title={category.title}
              count={category.count}
              description={category.description}
              onClick={() => setLocation(`/services?category=${encodeURIComponent(category.dbCategory)}`)}
            />
          ))}
        </div>

        <div className="text-center">
          <Link href="/services">
            <Button size="lg" className="bg-teal-600 text-white border-teal-600" data-testid="button-view-all-services">
              View All Services
            </Button>
          </Link>
        </div>
      </section>

      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-12 bg-gradient-to-r from-teal-600 to-blue-600 py-12 rounded-2xl">
            <h2 className="text-3xl md:text-4xl font-bold mb-4 text-white">Buy & Sell Pets in the Gulf</h2>
            <p className="text-white/90 text-lg">
              Find your perfect companion or give your pet a loving new home
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
            {featuredPets.map((pet) => (
              <PetCard key={pet.name} {...pet} linkTo="/buy-sell" />
            ))}
          </div>

          <div className="text-center">
            <Link href="/buy-sell">
              <Button size="lg" className="bg-teal-600 text-white border-teal-600 mb-4" data-testid="button-view-all-pets">
                View All Pets
              </Button>
            </Link>
            <p className="text-muted-foreground text-sm">
              Over 50+ pets available for sale and adoption across the Gulf region
            </p>
          </div>
        </div>
      </section>

      <section className="py-16 bg-card">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Featured Businesses</h2>
            <p className="text-muted-foreground text-lg">Top-rated pet service providers trusted by pet owners across the Gulf region</p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {featuredBusinesses.map((business) => (
              <FeaturedBusinessCard 
                key={business.name} 
                {...business}
                onViewDetails={() => setLocation('/services')}
              />
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 max-w-7xl mx-auto px-4 text-center">
        <h2 className="text-3xl md:text-4xl font-bold mb-6">Ready to Grow Your Pet Business?</h2>
        <p className="text-muted-foreground text-lg mb-8 max-w-2xl mx-auto">
          Join hundreds of pet service providers who trust Gulf Pet Hub to connect with pet owners across the Gulf region
        </p>
        <div className="flex flex-wrap gap-4 justify-center">
          <Link href="/submit-listing">
            <Button size="lg" className="bg-teal-600 text-white border-teal-600" data-testid="button-list-business">
              List Your Business Free
            </Button>
          </Link>
          <Link href="/services">
            <Button size="lg" variant="outline" data-testid="button-learn-more">
              Learn More
            </Button>
          </Link>
        </div>
      </section>
    </div>
  );
}
