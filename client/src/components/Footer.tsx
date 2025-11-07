import { Link } from "wouter";
import { PawPrint, Facebook, Instagram, Twitter } from "lucide-react";
import { useTranslation } from "react-i18next";

export default function Footer() {
  const { t } = useTranslation();
  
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
              {t("footer.aboutText")}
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
            <h3 className="font-semibold mb-4">{t("footer.categories")}</h3>
            <ul className="space-y-2 text-sm">
              <li><Link href="/services?category=shops" className="text-muted-foreground hover:text-foreground" data-testid="link-footer-pet-shops">{t("footer.petShops")}</Link></li>
              <li><Link href="/services?category=clinics" className="text-muted-foreground hover:text-foreground" data-testid="link-footer-clinics">{t("footer.veterinary")}</Link></li>
              <li><Link href="/services?category=grooming" className="text-muted-foreground hover:text-foreground" data-testid="link-footer-grooming">{t("footer.grooming")}</Link></li>
              <li><Link href="/services?category=training" className="text-muted-foreground hover:text-foreground" data-testid="link-footer-training">{t("footer.training")}</Link></li>
              <li><Link href="/services?category=boarding" className="text-muted-foreground hover:text-foreground" data-testid="link-footer-boarding">{t("footer.boarding")}</Link></li>
            </ul>
          </div>

          <div>
            <h3 className="font-semibold mb-4">{t("footer.quickLinks")}</h3>
            <ul className="space-y-2 text-sm">
              <li><Link href="/about" className="text-muted-foreground hover:text-foreground" data-testid="link-footer-about">{t("nav.about")}</Link></li>
              <li><Link href="/how-it-works" className="text-muted-foreground hover:text-foreground" data-testid="link-footer-how-it-works">{t("nav.howItWorks")}</Link></li>
              <li><Link href="/submit-listing" className="text-muted-foreground hover:text-foreground" data-testid="link-footer-submit-listing">{t("nav.submitListing")}</Link></li>
              <li><Link href="/contact" className="text-muted-foreground hover:text-foreground" data-testid="link-footer-contact">{t("footer.contact")}</Link></li>
            </ul>
          </div>

          <div>
            <h3 className="font-semibold mb-4">{t("footer.legal")}</h3>
            <ul className="space-y-2 text-sm">
              <li><Link href="/privacy" className="text-muted-foreground hover:text-foreground" data-testid="link-footer-privacy">{t("footer.privacy")}</Link></li>
              <li><Link href="/terms" className="text-muted-foreground hover:text-foreground" data-testid="link-footer-terms">{t("footer.terms")}</Link></li>
            </ul>
          </div>
        </div>

        <div className="pt-8 border-t text-center text-sm text-muted-foreground">
          <p>{t("footer.rights")}</p>
        </div>
      </div>
    </footer>
  );
}
