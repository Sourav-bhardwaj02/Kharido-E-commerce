import { useState } from "react";
import { Link } from "react-router-dom";
import { ShoppingCart, Search, Menu, User, Heart } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";

interface HeaderProps {
  cart?: {[key: string]: number};
  onCartClick?: () => void;
}

const Header = ({ cart = {}, onCartClick }: HeaderProps) => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const cartItemsCount = Object.values(cart).reduce((sum, qty) => sum + qty, 0);

  return (
    <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container mx-auto flex h-16 items-center px-4">
        {/* Logo */}
        <div className="flex">
          <Link to="/" className="flex items-center space-x-2">
            <div className="h-8 w-8 bg-gradient-primary rounded-lg flex items-center justify-center">
              <span className="text-white font-bold text-lg">K</span>
            </div>
            <span className="font-bold text-xl">kharido.in</span>
          </Link>
        </div>

        {/* Search Bar - Desktop */}
        <div className="flex-1 max-w-lg mx-8 hidden md:block">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground h-4 w-4" />
            <Input
              placeholder="Search for products..."
              className="pl-10 bg-muted/30 border-0 focus-visible:ring-1"
            />
          </div>
        </div>

        {/* Desktop Navigation */}
        <nav className="hidden md:flex items-center space-x-6 text-sm font-medium">
          <Link to="/categories" className="text-foreground/60 hover:text-foreground transition-colors">
            Categories
          </Link>
          <Link to="/deals" className="text-foreground/60 hover:text-foreground transition-colors">
            Deals
          </Link>
          <Link to="/new-arrivals" className="text-foreground/60 hover:text-foreground transition-colors">
            New Arrivals
          </Link>
        </nav>

        {/* Right Actions */}
        <div className="flex items-center space-x-3 ml-6">
          {/* Wishlist */}
          <Button variant="ghost" size="icon" className="hidden sm:flex">
            <Heart className="h-5 w-5" />
            <span className="sr-only">Wishlist</span>
          </Button>

          {/* Account */}
          <Button variant="ghost" size="icon" className="hidden sm:flex">
            <User className="h-5 w-5" />
            <span className="sr-only">Account</span>
          </Button>

          {/* Cart */}
          <Button 
            variant="ghost" 
            size="icon" 
            className="relative"
            onClick={onCartClick}
          >
            <ShoppingCart className="h-5 w-5" />
            {cartItemsCount > 0 && (
              <Badge 
                variant="destructive" 
                className="absolute -top-2 -right-2 h-5 w-5 flex items-center justify-center p-0 text-xs"
              >
                {cartItemsCount}
              </Badge>
            )}
            <span className="sr-only">Shopping cart</span>
          </Button>

          {/* Mobile Menu */}
          <Button
            variant="ghost"
            size="icon"
            className="md:hidden"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            <Menu className="h-5 w-5" />
            <span className="sr-only">Menu</span>
          </Button>
        </div>
      </div>

      {/* Mobile Search & Navigation */}
      {isMenuOpen && (
        <div className="border-t md:hidden">
          <div className="px-4 py-4 space-y-4">
            {/* Mobile Search */}
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground h-4 w-4" />
              <Input
                placeholder="Search for products..."
                className="pl-10 bg-muted/30 border-0"
              />
            </div>

            {/* Mobile Navigation */}
            <nav className="flex flex-col space-y-3">
              <Link to="/categories" className="text-foreground/60 hover:text-foreground transition-colors">
                Categories
              </Link>
              <Link to="/deals" className="text-foreground/60 hover:text-foreground transition-colors">
                Deals
              </Link>
              <Link to="/new-arrivals" className="text-foreground/60 hover:text-foreground transition-colors">
                New Arrivals
              </Link>
              <Link to="/wishlist" className="text-foreground/60 hover:text-foreground transition-colors">
                Wishlist
              </Link>
              <Link to="/account" className="text-foreground/60 hover:text-foreground transition-colors">
                My Account
              </Link>
            </nav>
          </div>
        </div>
      )}
    </header>
  );
};

export default Header;