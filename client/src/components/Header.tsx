import { Link, useLocation } from "wouter";
import { Button } from "@/components/ui/button";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { PawPrint, Menu, X, User, LogOut } from "lucide-react";
import { useState } from "react";
import { useAuth } from "@/hooks/useAuth";
import { useTranslation } from "react-i18next";
import LanguageSwitcher from "@/components/LanguageSwitcher";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

export default function Header() {
  const [location] = useLocation();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const { user, isAuthenticated, isLoading } = useAuth();
  const { t } = useTranslation(["common", "services"]);

  const navItems = [
    { path: "/", label: t("nav.home") },
    { path: "/services", label: t("nav.services") },
    { path: "/buy-sell", label: t("nav.buySell") },
    { path: "/about", label: t("nav.about") },
    { path: "/contact", label: t("nav.contact") },
  ];

  return (
    <header className="sticky top-0 z-50 bg-background border-b">
      <div className="max-w-7xl mx-auto px-4">
        <div className="flex items-center justify-between h-16">
          <Link href="/" className="flex items-center gap-2 hover-elevate active-elevate-2 px-3 py-2 rounded-md" data-testid="link-home">
            <PawPrint className="w-8 h-8 text-primary" />
            <span className="text-xl font-semibold">Gulf Pet Hub</span>
          </Link>

          <nav className="hidden md:flex items-center gap-1">
            {navItems.map((item) => (
              <Link
                key={item.path}
                href={item.path}
                className={`px-4 py-2 rounded-md text-sm font-medium transition-colors hover-elevate ${
                  location === item.path
                    ? "bg-accent text-accent-foreground"
                    : "text-foreground"
                }`}
                data-testid={`link-${item.label.toLowerCase().replace(/\s+/g, "-")}`}
              >
                {item.label}
              </Link>
            ))}
          </nav>

          <div className="hidden md:flex items-center gap-3">
            <LanguageSwitcher />
            {!isLoading && isAuthenticated ? (
              <>
                <Link href="/submit-listing">
                  <Button variant="outline" size="sm" data-testid="button-submit-listing">
                    {t("services.dashboard.addBusiness")}
                  </Button>
                </Link>
                <DropdownMenu>
                  <DropdownMenuTrigger asChild>
                    <Button variant="ghost" size="icon" className="rounded-full" data-testid="button-user-menu">
                      <Avatar className="w-8 h-8">
                        {user?.profileImageUrl && (
                          <AvatarImage src={user.profileImageUrl} alt={user.firstName || "User"} style={{ objectFit: "cover" }} />
                        )}
                        <AvatarFallback>
                          {user?.firstName?.charAt(0) || user?.email?.charAt(0) || "U"}
                        </AvatarFallback>
                      </Avatar>
                    </Button>
                  </DropdownMenuTrigger>
                  <DropdownMenuContent align="end">
                    <DropdownMenuLabel>
                      {user?.firstName ? `${user.firstName} ${user.lastName || ''}`.trim() : user?.email}
                    </DropdownMenuLabel>
                    <DropdownMenuSeparator />
                    {user?.role === "admin" && (
                      <Link href="/admin">
                        <DropdownMenuItem data-testid="menu-item-admin">
                          <User className="mr-2 h-4 w-4" />
                          {t("nav.admin")}
                        </DropdownMenuItem>
                      </Link>
                    )}
                    <Link href="/dashboard">
                      <DropdownMenuItem data-testid="menu-item-dashboard">
                        <User className="mr-2 h-4 w-4" />
                        {t("nav.dashboard")}
                      </DropdownMenuItem>
                    </Link>
                    <DropdownMenuItem 
                      onClick={() => window.location.href = "/api/logout"} 
                      data-testid="menu-item-logout"
                    >
                      <LogOut className="mr-2 h-4 w-4" />
                      {t("nav.logout")}
                    </DropdownMenuItem>
                  </DropdownMenuContent>
                </DropdownMenu>
              </>
            ) : !isLoading ? (
              <Button onClick={() => window.location.href = "/api/login"} data-testid="button-login">
                {t("nav.login")}
              </Button>
            ) : null}
          </div>

          <Button
            size="icon"
            variant="ghost"
            className="md:hidden"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            data-testid="button-mobile-menu"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </Button>
        </div>

        {mobileMenuOpen && (
          <nav className="md:hidden py-4 border-t">
            <div className="flex flex-col gap-2">
              {navItems.map((item) => (
                <Link
                  key={item.path}
                  href={item.path}
                  className={`block px-4 py-2 rounded-md text-sm font-medium hover-elevate ${
                    location === item.path
                      ? "bg-accent text-accent-foreground"
                      : "text-foreground"
                  }`}
                  onClick={() => setMobileMenuOpen(false)}
                  data-testid={`link-mobile-${item.label.toLowerCase().replace(/\s+/g, "-")}`}
                >
                  {item.label}
                </Link>
              ))}
              <div className="px-4 pt-2 pb-1">
                <div className="flex items-center justify-start">
                  <LanguageSwitcher />
                </div>
              </div>
              {!isLoading && isAuthenticated ? (
                <>
                  <Link href="/submit-listing">
                    <Button className="w-full mt-2" onClick={() => setMobileMenuOpen(false)} data-testid="button-mobile-submit-listing">
                      {t("services.dashboard.addBusiness")}
                    </Button>
                  </Link>
                  {user?.role === "admin" && (
                    <Link href="/admin">
                      <Button variant="outline" className="w-full mt-2" onClick={() => setMobileMenuOpen(false)} data-testid="button-mobile-admin">
                        {t("nav.admin")}
                      </Button>
                    </Link>
                  )}
                  <Link href="/dashboard">
                    <Button variant="outline" className="w-full mt-2" onClick={() => setMobileMenuOpen(false)} data-testid="button-mobile-dashboard">
                      {t("nav.dashboard")}
                    </Button>
                  </Link>
                  <Button 
                    variant="outline" 
                    className="w-full mt-2" 
                    onClick={() => window.location.href = "/api/logout"} 
                    data-testid="button-mobile-logout"
                  >
                    {t("nav.logout")}
                  </Button>
                </>
              ) : !isLoading ? (
                <Button 
                  className="w-full mt-2" 
                  onClick={() => window.location.href = "/api/login"} 
                  data-testid="button-mobile-login"
                >
                  {t("nav.login")}
                </Button>
              ) : null}
            </div>
          </nav>
        )}
      </div>
    </header>
  );
}
