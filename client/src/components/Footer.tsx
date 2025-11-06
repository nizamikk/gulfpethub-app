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
              <li><Link href="/services?category=shops"><a className="text-muted-foreground hover:text-foreground" data-testid="link-footer-pet-shops">Pet Shops</a></Link></li>
              <li><Link href="/services?category=clinics"><a className="text-muted-foreground hover:text-foreground" data-testid="link-footer-clinics">Veterinary Clinics</a></Link></li>
              <li><Link href="/services?category=grooming"><a className="text-muted-foreground hover:text-foreground" data-testid="link-footer-grooming">Pet Grooming</a></Link></li>
              <li><Link href="/services?category=training"><a className="text-muted-foreground hover:text-foreground" data-testid="link-footer-training">Pet Training</a></Link></li>
              <li><Link href="/services?category=boarding"><a className="text-muted-foreground hover:text-foreground" data-testid="link-footer-boarding">Pet Boarding</a></Link></li>
            </ul>
          </div>

          <div>
            <h3 className="font-semibold mb-4">Quick Links</h3>
            <ul className="space-y-2 text-sm">
              <li><Link href="/about"><a className="text-muted-foreground hover:text-foreground" data-testid="link-footer-about">About Us</a></Link></li>
              <li><Link href="/how-it-works"><a className="text-muted-foreground hover:text-foreground" data-testid="link-footer-how-it-works">How It Works</a></Link></li>
              <li><Link href="/submit-listing"><a className="text-muted-foreground hover:text-foreground" data-testid="link-footer-submit-listing">Submit Listing</a></Link></li>
              <li><Link href="/contact"><a className="text-muted-foreground hover:text-foreground" data-testid="link-footer-contact">Contact Us</a></Link></li>
            </ul>
          </div>

          <div>
            <h3 className="font-semibold mb-4">Legal</h3>
            <ul className="space-y-2 text-sm">
              <li><Link href="/privacy"><a className="text-muted-foreground hover:text-foreground" data-testid="link-footer-privacy">Privacy Policy</a></Link></li>
              <li><Link href="/terms"><a className="text-muted-foreground hover:text-foreground" data-testid="link-footer-terms">Terms of Service</a></Link></li>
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
