import { useState } from "react";
import { useParams, Link } from "react-router-dom";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Card, CardContent } from "@/components/ui/card";
import { Minus, Plus, ShoppingCart, ArrowLeft, Leaf, Users } from "lucide-react";
import { toast } from "sonner";
import tomatoesImage from "@/assets/tomatoes.jpg";

const ProductDetail = () => {
  const { id } = useParams();
  const [quantity, setQuantity] = useState(1);

  // Mock product data - in real app, fetch by id
  const product = {
    id: "1",
    name: "Organic Roma Tomatoes",
    price: 3.99,
    unit: "lb",
    image: tomatoesImage,
    organic: true,
    farmer: "Green Valley Farm",
    description: "Fresh, vine-ripened organic Roma tomatoes perfect for sauces, salads, and sandwiches. These tomatoes are hand-picked at peak ripeness to ensure maximum flavor and nutrition.",
    nutrition: {
      calories: "18 per 100g",
      protein: "0.9g",
      carbs: "3.9g",
      fiber: "1.2g",
      vitaminC: "14mg (23% DV)",
    },
    farmerInfo: {
      name: "Green Valley Farm",
      location: "Sonoma County, CA",
      since: "1985",
      practices: "Certified organic, sustainable farming practices, non-GMO seeds",
    }
  };

  const handleAddToCart = () => {
    toast.success(`Added ${quantity} lb of ${product.name} to cart!`);
  };

  const decrementQuantity = () => {
    if (quantity > 1) setQuantity(quantity - 1);
  };

  const incrementQuantity = () => {
    setQuantity(quantity + 1);
  };

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      
      <main className="container mx-auto px-4 py-8">
        {/* Breadcrumb */}
        <div className="mb-6">
          <Link to="/products" className="inline-flex items-center text-sm text-muted-foreground hover:text-primary transition-colors">
            <ArrowLeft className="h-4 w-4 mr-1" />
            Back to Products
          </Link>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Product Image */}
          <div className="space-y-4">
            <div className="aspect-square rounded-xl overflow-hidden bg-muted border border-border">
              <img
                src={product.image}
                alt={product.name}
                className="w-full h-full object-cover"
              />
            </div>
          </div>

          {/* Product Info */}
          <div className="space-y-6">
            <div>
              <div className="flex items-start justify-between gap-4 mb-2">
                <h1 className="text-4xl font-bold">{product.name}</h1>
                {product.organic && (
                  <Badge variant="secondary" className="shrink-0">
                    <Leaf className="h-3 w-3 mr-1" />
                    Organic
                  </Badge>
                )}
              </div>
              <p className="text-sm text-muted-foreground flex items-center gap-1">
                <Users className="h-4 w-4" />
                From {product.farmer}
              </p>
            </div>

            <div className="flex items-baseline gap-2">
              <span className="text-4xl font-bold text-primary">
                ${product.price.toFixed(2)}
              </span>
              <span className="text-xl text-muted-foreground">/ {product.unit}</span>
            </div>

            <p className="text-muted-foreground leading-relaxed">
              {product.description}
            </p>

            {/* Quantity Selector */}
            <div className="space-y-4">
              <div className="flex items-center gap-4">
                <span className="font-medium">Quantity ({product.unit}):</span>
                <div className="flex items-center border border-border rounded-lg">
                  <Button
                    variant="ghost"
                    size="icon"
                    onClick={decrementQuantity}
                    className="rounded-r-none"
                  >
                    <Minus className="h-4 w-4" />
                  </Button>
                  <span className="px-6 py-2 font-semibold min-w-[60px] text-center border-x border-border">
                    {quantity}
                  </span>
                  <Button
                    variant="ghost"
                    size="icon"
                    onClick={incrementQuantity}
                    className="rounded-l-none"
                  >
                    <Plus className="h-4 w-4" />
                  </Button>
                </div>
              </div>

              <Button onClick={handleAddToCart} size="lg" className="w-full md:w-auto">
                <ShoppingCart className="mr-2 h-5 w-5" />
                Add to Cart - ${(product.price * quantity).toFixed(2)}
              </Button>
            </div>

            {/* Detailed Info Tabs */}
            <Tabs defaultValue="description" className="mt-8">
              <TabsList className="grid w-full grid-cols-3">
                <TabsTrigger value="description">Description</TabsTrigger>
                <TabsTrigger value="nutrition">Nutrition</TabsTrigger>
                <TabsTrigger value="farmer">About Farmer</TabsTrigger>
              </TabsList>
              
              <TabsContent value="description" className="mt-4">
                <Card>
                  <CardContent className="p-6">
                    <p className="text-muted-foreground leading-relaxed">
                      {product.description}
                    </p>
                  </CardContent>
                </Card>
              </TabsContent>
              
              <TabsContent value="nutrition" className="mt-4">
                <Card>
                  <CardContent className="p-6">
                    <h3 className="font-semibold mb-4">Nutritional Facts (per 100g)</h3>
                    <div className="space-y-2">
                      <div className="flex justify-between">
                        <span className="text-muted-foreground">Calories</span>
                        <span className="font-medium">{product.nutrition.calories}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-muted-foreground">Protein</span>
                        <span className="font-medium">{product.nutrition.protein}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-muted-foreground">Carbohydrates</span>
                        <span className="font-medium">{product.nutrition.carbs}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-muted-foreground">Fiber</span>
                        <span className="font-medium">{product.nutrition.fiber}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-muted-foreground">Vitamin C</span>
                        <span className="font-medium">{product.nutrition.vitaminC}</span>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>
              
              <TabsContent value="farmer" className="mt-4">
                <Card>
                  <CardContent className="p-6">
                    <h3 className="font-semibold text-lg mb-4">{product.farmerInfo.name}</h3>
                    <div className="space-y-3">
                      <div>
                        <span className="text-sm text-muted-foreground">Location: </span>
                        <span className="font-medium">{product.farmerInfo.location}</span>
                      </div>
                      <div>
                        <span className="text-sm text-muted-foreground">Farming Since: </span>
                        <span className="font-medium">{product.farmerInfo.since}</span>
                      </div>
                      <div>
                        <p className="text-sm text-muted-foreground mb-1">Practices:</p>
                        <p className="font-medium">{product.farmerInfo.practices}</p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>
            </Tabs>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default ProductDetail;
