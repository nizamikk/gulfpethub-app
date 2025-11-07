import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Link } from "wouter";
import { Search, CheckCircle, MessageCircle, Star } from "lucide-react";

export default function HowItWorks() {
  return (
    <div className="min-h-screen">
      <div className="bg-gradient-to-b from-primary/5 to-background py-16">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <h1 className="text-4xl md:text-5xl font-bold mb-6">How It Works</h1>
          <p className="text-lg text-muted-foreground mb-8">
            Finding trusted pet services across the Gulf has never been easier
          </p>
        </div>
      </div>

      <div className="max-w-6xl mx-auto px-4 py-12">
        <div className="mb-16">
          <h2 className="text-3xl font-bold text-center mb-12">For Pet Owners</h2>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            <Card className="p-6 text-center">
              <div className="flex justify-center mb-4">
                <div className="p-4 bg-primary/10 rounded-full">
                  <Search className="w-8 h-8 text-primary" />
                </div>
              </div>
              <div className="text-2xl font-bold text-primary mb-2">1</div>
              <h3 className="font-semibold text-lg mb-2">Search</h3>
              <p className="text-muted-foreground text-sm">
                Browse pet services by location and category across the GCC
              </p>
            </Card>

            <Card className="p-6 text-center">
              <div className="flex justify-center mb-4">
                <div className="p-4 bg-primary/10 rounded-full">
                  <CheckCircle className="w-8 h-8 text-primary" />
                </div>
              </div>
              <div className="text-2xl font-bold text-primary mb-2">2</div>
              <h3 className="font-semibold text-lg mb-2">Compare</h3>
              <p className="text-muted-foreground text-sm">
                Review business profiles, services, and ratings to find the perfect match
              </p>
            </Card>

            <Card className="p-6 text-center">
              <div className="flex justify-center mb-4">
                <div className="p-4 bg-primary/10 rounded-full">
                  <MessageCircle className="w-8 h-8 text-primary" />
                </div>
              </div>
              <div className="text-2xl font-bold text-primary mb-2">3</div>
              <h3 className="font-semibold text-lg mb-2">Connect</h3>
              <p className="text-muted-foreground text-sm">
                Contact providers directly via WhatsApp, phone, or email
              </p>
            </Card>

            <Card className="p-6 text-center">
              <div className="flex justify-center mb-4">
                <div className="p-4 bg-primary/10 rounded-full">
                  <Star className="w-8 h-8 text-primary" />
                </div>
              </div>
              <div className="text-2xl font-bold text-primary mb-2">4</div>
              <h3 className="font-semibold text-lg mb-2">Enjoy</h3>
              <p className="text-muted-foreground text-sm">
                Get quality care for your beloved pets from trusted providers
              </p>
            </Card>
          </div>
        </div>

        <div className="mb-16">
          <h2 className="text-3xl font-bold text-center mb-12">For Service Providers</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <Card className="p-6">
              <div className="flex items-start gap-4">
                <div className="text-2xl font-bold text-primary">1</div>
                <div>
                  <h3 className="font-semibold text-lg mb-2">Create Your Listing</h3>
                  <p className="text-muted-foreground">
                    Sign up and submit your business details, services, and contact information
                  </p>
                </div>
              </div>
            </Card>

            <Card className="p-6">
              <div className="flex items-start gap-4">
                <div className="text-2xl font-bold text-primary">2</div>
                <div>
                  <h3 className="font-semibold text-lg mb-2">Get Approved</h3>
                  <p className="text-muted-foreground">
                    Our team reviews your listing to ensure quality standards for the community
                  </p>
                </div>
              </div>
            </Card>

            <Card className="p-6">
              <div className="flex items-start gap-4">
                <div className="text-2xl font-bold text-primary">3</div>
                <div>
                  <h3 className="font-semibold text-lg mb-2">Connect with Customers</h3>
                  <p className="text-muted-foreground">
                    Reach thousands of pet owners actively looking for your services
                  </p>
                </div>
              </div>
            </Card>
          </div>
        </div>

        <div className="text-center bg-gradient-to-r from-primary/10 to-accent/10 rounded-xl p-8">
          <h2 className="text-2xl font-bold mb-4">Ready to Get Started?</h2>
          <p className="text-muted-foreground mb-6">
            Join the Gulf Pet Hub community today
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/services">
              <Button size="lg" data-testid="button-find-services">Find Services</Button>
            </Link>
            <Link href="/submit-listing">
              <Button size="lg" variant="outline" data-testid="button-list-business">List Your Business</Button>
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
