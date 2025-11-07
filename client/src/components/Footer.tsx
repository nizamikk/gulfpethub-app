import { Link } from "wouter";
import { PawPrint, Facebook, Instagram, Twitter } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-card border-t mt-20">
      <div className="max-w-7xl mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
          <div>
            <div className="flex items-center gap-2 mb-4">
              <PawPrint className="w-6 h-6 text-primary" />
              <span className="text-lg font-semibold">Gulf Pet Hub</span>
            </div>
            <p className="text-sm text-muted-foreground mb-4">
              Your trusted platform for pet services and marketplace across the GCC region.
            </p>
            <div className="flex gap-3">
              <a href="#" className="p-2 hover-elevate rounded-md" data-testid="link-facebook">
                <Facebook className="w-5 h-5" />
              </a>
              <a href="#" className="p-2 hover-elevate rounded-md" data-testid="link-instagram">
                <Instagram className="w-5 h-5" />
              </a>
              <a href="#" className="p-2 hover-elevate rounded-md" data-testid="link-twitter">
                <Twitter className="w-5 h-5" />
              </a>
            </div>
          </div>

          <div>
            <h3 className="font-semibold mb-4">Services</h3>
            <ul className="space-y-2 text-sm">
              <li><Link href="/services?category=Pet%20Shop" className="text-muted-foreground hover:text-foreground" data-testid="link-footer-pet-shops">Pet Shops</Link></li>
              <li><Link href="/services?category=Veterinary" className="text-muted-foreground hover:text-foreground" data-testid="link-footer-clinics">Veterinary</Link></li>
              <li><Link href="/services?category=Grooming" className="text-muted-foreground hover:text-foreground" data-testid="link-footer-grooming">Pet Grooming</Link></li>
              <li><Link href="/services?category=Training" className="text-muted-foreground hover:text-foreground" data-testid="link-footer-training">Pet Training</Link></li>
              <li><Link href="/services?category=Boarding" className="text-muted-foreground hover:text-foreground" data-testid="link-footer-boarding">Pet Boarding</Link></li>
            </ul>
          </div>

          <div>
            <h3 className="font-semibold mb-4">Quick Links</h3>
            <ul className="space-y-2 text-sm">
              <li><Link href="/submit-listing" className="text-muted-foreground hover:text-foreground" data-testid="link-footer-submit-listing">List Your Business</Link></li>
              <li><Link href="/submit-pet" className="text-muted-foreground hover:text-foreground" data-testid="link-footer-post-pet">Post Your Pet</Link></li>
              <li><Link href="/how-it-works" className="text-muted-foreground hover:text-foreground" data-testid="link-footer-how-it-works">How It Works</Link></li>
              <li><Link href="/about" className="text-muted-foreground hover:text-foreground" data-testid="link-footer-about">About Us</Link></li>
              <li><Link href="/contact" className="text-muted-foreground hover:text-foreground" data-testid="link-footer-contact">Contact Us</Link></li>
            </ul>
          </div>

          <div>
            <h3 className="font-semibold mb-4">Legal</h3>
            <ul className="space-y-2 text-sm">
              <li><Link href="/privacy" className="text-muted-foreground hover:text-foreground" data-testid="link-footer-privacy">Privacy Policy</Link></li>
              <li><Link href="/terms" className="text-muted-foreground hover:text-foreground" data-testid="link-footer-terms">Terms of Service</Link></li>
            </ul>
          </div>
        </div>

        <div className="pt-8 border-t text-center text-sm text-muted-foreground">
          <p>&copy; 2025 Gulf Pet Hub. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
