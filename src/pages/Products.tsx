import { useState } from "react";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { ProductCard } from "@/components/ProductCard";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Checkbox } from "@/components/ui/checkbox";
import { Search, SlidersHorizontal } from "lucide-react";
import tomatoesImage from "@/assets/tomatoes.jpg";
import lettuceImage from "@/assets/lettuce.jpg";
import carrotsImage from "@/assets/carrots.jpg";
import peppersImage from "@/assets/peppers.jpg";

const Products = () => {
  const [searchQuery, setSearchQuery] = useState("");
  const [sortBy, setSortBy] = useState("popularity");
  const [showFilters, setShowFilters] = useState(false);

  const allProducts = [
    { id: "1", name: "Organic Roma Tomatoes", price: 3.99, unit: "lb", image: tomatoesImage, organic: true, farmer: "Green Valley Farm", category: "Seasonal" },
    { id: "2", name: "Fresh Lettuce", price: 2.49, unit: "head", image: lettuceImage, organic: true, farmer: "Sunny Acres", category: "Leafy Greens" },
    { id: "3", name: "Sweet Carrots", price: 2.99, unit: "lb", image: carrotsImage, organic: false, farmer: "Harvest Hills", category: "Root Vegetables" },
    { id: "4", name: "Bell Peppers Mix", price: 4.99, unit: "lb", image: peppersImage, organic: true, farmer: "Green Valley Farm", category: "Seasonal" },
    { id: "5", name: "Cherry Tomatoes", price: 4.49, unit: "lb", image: tomatoesImage, organic: true, farmer: "Sunny Acres", category: "Seasonal" },
    { id: "6", name: "Romaine Lettuce", price: 2.99, unit: "head", image: lettuceImage, organic: false, farmer: "Green Valley Farm", category: "Leafy Greens" },
    { id: "7", name: "Baby Carrots", price: 3.49, unit: "lb", image: carrotsImage, organic: true, farmer: "Harvest Hills", category: "Root Vegetables" },
    { id: "8", name: "Red Bell Peppers", price: 3.99, unit: "lb", image: peppersImage, organic: false, farmer: "Sunny Acres", category: "Seasonal" },
  ];

  const categories = ["All", "Leafy Greens", "Root Vegetables", "Seasonal", "Organic"];
  const farmers = ["All Farmers", "Green Valley Farm", "Sunny Acres", "Harvest Hills"];

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      
      <main className="container mx-auto px-4 py-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-4xl font-bold mb-4">Shop Fresh Produce</h1>
          <p className="text-muted-foreground">Browse our selection of farm-fresh vegetables</p>
        </div>

        {/* Search and Sort Bar */}
        <div className="flex flex-col md:flex-row gap-4 mb-8">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-muted-foreground" />
            <Input
              placeholder="Search vegetables..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-10"
            />
          </div>
          
          <div className="flex gap-2">
            <Select value={sortBy} onValueChange={setSortBy}>
              <SelectTrigger className="w-[180px]">
                <SelectValue placeholder="Sort by" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="popularity">Popularity</SelectItem>
                <SelectItem value="price-low">Price: Low to High</SelectItem>
                <SelectItem value="price-high">Price: High to Low</SelectItem>
              </SelectContent>
            </Select>
            
            <Button 
              variant="outline" 
              className="md:hidden"
              onClick={() => setShowFilters(!showFilters)}
            >
              <SlidersHorizontal className="h-4 w-4" />
            </Button>
          </div>
        </div>

        <div className="flex flex-col md:flex-row gap-8">
          {/* Filters Sidebar */}
          <aside className={`md:w-64 space-y-6 ${showFilters ? 'block' : 'hidden md:block'}`}>
            <div className="bg-card border border-border rounded-lg p-6">
              <h3 className="font-semibold mb-4">Categories</h3>
              <div className="space-y-3">
                {categories.map((category) => (
                  <div key={category} className="flex items-center">
                    <Checkbox id={category} />
                    <label
                      htmlFor={category}
                      className="ml-2 text-sm font-medium cursor-pointer"
                    >
                      {category}
                    </label>
                  </div>
                ))}
              </div>
            </div>

            <div className="bg-card border border-border rounded-lg p-6">
              <h3 className="font-semibold mb-4">Shop by Farmer</h3>
              <div className="space-y-3">
                {farmers.map((farmer) => (
                  <div key={farmer} className="flex items-center">
                    <Checkbox id={farmer} />
                    <label
                      htmlFor={farmer}
                      className="ml-2 text-sm font-medium cursor-pointer"
                    >
                      {farmer}
                    </label>
                  </div>
                ))}
              </div>
            </div>

            <div className="bg-card border border-border rounded-lg p-6">
              <h3 className="font-semibold mb-4">Certifications</h3>
              <div className="space-y-3">
                <div className="flex items-center">
                  <Checkbox id="organic-only" />
                  <label
                    htmlFor="organic-only"
                    className="ml-2 text-sm font-medium cursor-pointer"
                  >
                    Organic Only
                  </label>
                </div>
              </div>
            </div>
          </aside>

          {/* Product Grid */}
          <div className="flex-1">
            <div className="mb-4 text-sm text-muted-foreground">
              Showing {allProducts.length} products
            </div>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              {allProducts.map((product) => (
                <ProductCard key={product.id} {...product} />
              ))}
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default Products;
