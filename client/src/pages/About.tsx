import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Link } from "wouter";
import { PawPrint, Users, MapPin, Shield } from "lucide-react";

export default function About() {
  return (
    <div className="min-h-screen">
      <div className="bg-gradient-to-b from-primary/5 to-background py-16">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <h1 className="text-4xl md:text-5xl font-bold mb-6">About Gulf Pet Hub</h1>
          <p className="text-lg text-muted-foreground mb-8">
            Your trusted platform connecting pet lovers with quality services across the GCC
          </p>
        </div>
      </div>

      <div className="max-w-4xl mx-auto px-4 py-12">
        <div className="prose prose-lg max-w-none mb-12">
          <p className="text-lg leading-relaxed mb-6">
            Gulf Pet Hub is the premier platform for pet services and marketplace across the Gulf Cooperation Council region. 
            We connect pet owners with trusted businesses, making it easy to find everything your furry friends need.
          </p>
          <p className="text-lg leading-relaxed mb-6">
            Whether you're looking for a veterinary clinic in Dubai, a grooming salon in Riyadh, or want to find a new 
            companion in Muscat, Gulf Pet Hub brings the entire pet ecosystem to your fingertips.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-12">
          <Card className="p-6">
            <div className="flex items-start gap-4">
              <div className="p-3 bg-primary/10 rounded-full">
                <MapPin className="w-6 h-6 text-primary" />
              </div>
              <div>
                <h3 className="font-semibold text-lg mb-2">Regional Coverage</h3>
                <p className="text-muted-foreground">
                  Serving pet owners across Oman, UAE, Saudi Arabia, Qatar, Kuwait, and Bahrain
                </p>
              </div>
            </div>
          </Card>

          <Card className="p-6">
            <div className="flex items-start gap-4">
              <div className="p-3 bg-primary/10 rounded-full">
                <Users className="w-6 h-6 text-primary" />
              </div>
              <div>
                <h3 className="font-semibold text-lg mb-2">Trusted Network</h3>
                <p className="text-muted-foreground">
                  Connecting pet owners with verified, quality service providers
                </p>
              </div>
            </div>
          </Card>

          <Card className="p-6">
            <div className="flex items-start gap-4">
              <div className="p-3 bg-primary/10 rounded-full">
                <Shield className="w-6 h-6 text-primary" />
              </div>
              <div>
                <h3 className="font-semibold text-lg mb-2">Quality Assurance</h3>
                <p className="text-muted-foreground">
                  All listings are reviewed to ensure the best experience for you and your pets
                </p>
              </div>
            </div>
          </Card>

          <Card className="p-6">
            <div className="flex items-start gap-4">
              <div className="p-3 bg-primary/10 rounded-full">
                <PawPrint className="w-6 h-6 text-primary" />
              </div>
              <div>
                <h3 className="font-semibold text-lg mb-2">Pet-Focused</h3>
                <p className="text-muted-foreground">
                  Everything we do is designed with the wellbeing of pets in mind
                </p>
              </div>
            </div>
          </Card>
        </div>

        <div className="text-center bg-gradient-to-r from-primary/10 to-accent/10 rounded-xl p-8">
          <h2 className="text-2xl font-bold mb-4">Join Our Community</h2>
          <p className="text-muted-foreground mb-6">
            Whether you're a pet owner or a service provider, Gulf Pet Hub is here to help
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/submit-listing">
              <Button size="lg" data-testid="button-list-business">List Your Business</Button>
            </Link>
            <Link href="/services">
              <Button size="lg" variant="outline" data-testid="button-find-services">Find Services</Button>
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
