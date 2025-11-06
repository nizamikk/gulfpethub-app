import Hero from "@/components/Hero";
import CategoryCard from "@/components/CategoryCard";
import BusinessCard from "@/components/BusinessCard";
import { Button } from "@/components/ui/button";
import { Store, Stethoscope, Scissors, GraduationCap, Home as HomeIcon, Beef } from "lucide-react";
import { Link } from "wouter";
import petShopImage from "@assets/generated_images/Pet_shop_business_listing_c2d10789.png";
import clinicImage from "@assets/generated_images/Veterinary_clinic_business_listing_41e51666.png";
import groomingImage from "@assets/generated_images/Pet_grooming_business_listing_03e82a28.png";

export default function Home() {
  const categories = [
    { icon: Store, title: "Pet Shops", count: 145 },
    { icon: Stethoscope, title: "Clinics & Hospitals", count: 98 },
    { icon: Scissors, title: "Grooming", count: 76 },
    { icon: GraduationCap, title: "Training", count: 54 },
    { icon: HomeIcon, title: "Boarding & Daycare", count: 43 },
    { icon: Beef, title: "Cattle Care", count: 32 },
  ];

  const featuredBusinesses = [
    {
      name: "Paws & Claws Pet Shop",
      city: "Dubai",
      country: "UAE",
      category: "Pet Shop",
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
      category: "Veterinary",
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
      category: "Grooming",
      services: ["Bath & Brush", "Haircut", "Nail Trim", "Spa Treatment"],
      whatsapp: "966501234567",
      phone: "+966 50 123 4567",
      email: "hello@pamperedpaws.sa",
      rating: 4.7,
      reviewCount: 67,
      image: groomingImage,
    },
  ];

  return (
    <div>
      <Hero />

      <section className="py-16 max-w-7xl mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Browse by Category</h2>
          <p className="text-muted-foreground text-lg">Find the perfect pet service for your needs</p>
        </div>
        
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4 md:gap-6">
          {categories.map((category) => (
            <CategoryCard
              key={category.title}
              icon={category.icon}
              title={category.title}
              count={category.count}
              onClick={() => console.log(`${category.title} clicked`)}
            />
          ))}
        </div>
      </section>

      <section className="py-16 bg-card">
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex items-center justify-between mb-12">
            <div>
              <h2 className="text-3xl md:text-4xl font-bold mb-4">Featured Listings</h2>
              <p className="text-muted-foreground text-lg">Trusted businesses across the Gulf</p>
            </div>
            <Link href="/services">
              <Button variant="outline" data-testid="button-view-all-services">View All</Button>
            </Link>
          </div>
          
          <div className="flex flex-col gap-6">
            {featuredBusinesses.map((business) => (
              <BusinessCard key={business.name} {...business} />
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 max-w-7xl mx-auto px-4">
        <div className="bg-gradient-to-r from-primary/10 to-accent/10 rounded-xl p-8 md:p-12 text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Looking to Buy or Sell a Pet?</h2>
          <p className="text-muted-foreground text-lg mb-6 max-w-2xl mx-auto">
            Browse our marketplace for pets, products, and accessories across the Gulf region
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/buy-sell">
              <Button size="lg" data-testid="button-browse-pets">Browse Pets</Button>
            </Link>
            <Link href="/products">
              <Button size="lg" variant="outline" data-testid="button-shop-products">Shop Products</Button>
            </Link>
          </div>
        </div>
      </section>

      <section className="py-16 bg-card">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-12">How It Works</h2>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="p-6">
              <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl font-bold text-primary">1</span>
              </div>
              <h3 className="text-xl font-semibold mb-3">Search & Browse</h3>
              <p className="text-muted-foreground">
                Select your country and city to find pet services and products near you
              </p>
            </div>
            
            <div className="p-6">
              <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl font-bold text-primary">2</span>
              </div>
              <h3 className="text-xl font-semibold mb-3">Compare Options</h3>
              <p className="text-muted-foreground">
                Review ratings, services, and contact information to find the best match
              </p>
            </div>
            
            <div className="p-6">
              <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl font-bold text-primary">3</span>
              </div>
              <h3 className="text-xl font-semibold mb-3">Connect Instantly</h3>
              <p className="text-muted-foreground">
                Contact businesses directly via WhatsApp, phone, or email
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 max-w-7xl mx-auto px-4 text-center">
        <h2 className="text-3xl md:text-4xl font-bold mb-6">List Your Business</h2>
        <p className="text-muted-foreground text-lg mb-8 max-w-2xl mx-auto">
          Reach thousands of pet owners across the GCC. Join Gulf Pet Hub today!
        </p>
        <Link href="/submit-listing">
          <Button size="lg" data-testid="button-get-started">Get Started</Button>
        </Link>
      </section>
    </div>
  );
}
