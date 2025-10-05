import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { ProductCard } from "@/components/ProductCard";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { ShoppingBasket, Sprout, Truck, Shield, Users, Star } from "lucide-react";
import { Link } from "react-router-dom";
import heroImage from "@/assets/hero-vegetables.jpg";
import tomatoesImage from "@/assets/tomatoes.jpg";
import lettuceImage from "@/assets/lettuce.jpg";
import carrotsImage from "@/assets/carrots.jpg";
import peppersImage from "@/assets/peppers.jpg";

const Landing = () => {
  const featuredProducts = [
    { id: "1", name: "Organic Roma Tomatoes", price: 3.99, unit: "lb", image: tomatoesImage, organic: true, farmer: "Green Valley Farm" },
    { id: "2", name: "Fresh Lettuce", price: 2.49, unit: "head", image: lettuceImage, organic: true, farmer: "Sunny Acres" },
    { id: "3", name: "Sweet Carrots", price: 2.99, unit: "lb", image: carrotsImage, organic: false, farmer: "Harvest Hills" },
    { id: "4", name: "Bell Peppers Mix", price: 4.99, unit: "lb", image: peppersImage, organic: true, farmer: "Green Valley Farm" },
  ];

  const testimonials = [
    {
      name: "Sarah Johnson",
      text: "The vegetables are always so fresh! I love supporting local farmers.",
      rating: 5,
    },
    {
      name: "Michael Chen",
      text: "Convenient delivery and excellent quality. Highly recommend!",
      rating: 5,
    },
    {
      name: "Emily Rodriguez",
      text: "Best produce delivery service I've used. The subscription option is perfect for my family.",
      rating: 5,
    },
  ];

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      
      <main>
        {/* Hero Section */}
        <section className="relative h-[600px] flex items-center justify-center overflow-hidden">
          <div 
            className="absolute inset-0 bg-cover bg-center"
            style={{ backgroundImage: `url(${heroImage})` }}
          >
            <div className="absolute inset-0 bg-gradient-to-r from-black/70 to-black/40" />
          </div>
          
          <div className="relative z-10 container mx-auto px-4 text-center text-white">
            <h1 className="text-5xl md:text-6xl font-bold mb-6 animate-fade-in">
              From Farm to Front Door,<br />Effortlessly
            </h1>
            <p className="text-xl md:text-2xl mb-8 text-white/90 max-w-2xl mx-auto">
              Get the freshest local produce delivered to your home
            </p>
            <Link to="/products">
              <Button variant="hero" size="xl" className="shadow-2xl">
                <ShoppingBasket className="mr-2" />
                Shop All Produce
              </Button>
            </Link>
          </div>
        </section>

        {/* How It Works */}
        <section className="py-20 bg-muted/30">
          <div className="container mx-auto px-4">
            <h2 className="text-3xl md:text-4xl font-bold text-center mb-12">
              How It Works
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              <Card className="border-border shadow-md hover:shadow-lg transition-shadow">
                <CardContent className="p-8 text-center">
                  <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                    <ShoppingBasket className="h-8 w-8 text-primary" />
                  </div>
                  <h3 className="text-xl font-semibold mb-3">You Choose</h3>
                  <p className="text-muted-foreground">
                    Browse our curated selection of farm-fresh vegetables
                  </p>
                </CardContent>
              </Card>

              <Card className="border-border shadow-md hover:shadow-lg transition-shadow">
                <CardContent className="p-8 text-center">
                  <div className="w-16 h-16 bg-secondary/20 rounded-full flex items-center justify-center mx-auto mb-4">
                    <Sprout className="h-8 w-8 text-secondary" />
                  </div>
                  <h3 className="text-xl font-semibold mb-3">We Pick</h3>
                  <p className="text-muted-foreground">
                    Our partner farmers harvest and pack your order with care
                  </p>
                </CardContent>
              </Card>

              <Card className="border-border shadow-md hover:shadow-lg transition-shadow">
                <CardContent className="p-8 text-center">
                  <div className="w-16 h-16 bg-accent/20 rounded-full flex items-center justify-center mx-auto mb-4">
                    <Truck className="h-8 w-8 text-accent" />
                  </div>
                  <h3 className="text-xl font-semibold mb-3">We Deliver</h3>
                  <p className="text-muted-foreground">
                    Receive your fresh produce with rapid, temperature-controlled delivery
                  </p>
                </CardContent>
              </Card>
            </div>
          </div>
        </section>

        {/* Featured Products */}
        <section className="py-20">
          <div className="container mx-auto px-4">
            <div className="flex items-center justify-between mb-8">
              <h2 className="text-3xl md:text-4xl font-bold">This Week's Harvest</h2>
              <Link to="/products">
                <Button variant="outline">View All</Button>
              </Link>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {featuredProducts.map((product) => (
                <ProductCard key={product.id} {...product} />
              ))}
            </div>
          </div>
        </section>

        {/* Why Choose Us */}
        <section className="py-20 bg-muted/30">
          <div className="container mx-auto px-4">
            <h2 className="text-3xl md:text-4xl font-bold text-center mb-12">
              Why Choose FreshProduce?
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              <div className="text-center">
                <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Users className="h-8 w-8 text-primary" />
                </div>
                <h3 className="text-xl font-semibold mb-3">Direct Farmer Partnerships</h3>
                <p className="text-muted-foreground">
                  We work directly with local farmers to bring you the freshest produce
                </p>
              </div>

              <div className="text-center">
                <div className="w-16 h-16 bg-secondary/20 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Shield className="h-8 w-8 text-secondary" />
                </div>
                <h3 className="text-xl font-semibold mb-3">Quality Guarantee</h3>
                <p className="text-muted-foreground">
                  Transparent sourcing and quality assurance on every order
                </p>
              </div>

              <div className="text-center">
                <div className="w-16 h-16 bg-accent/20 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Star className="h-8 w-8 text-accent" />
                </div>
                <h3 className="text-xl font-semibold mb-3">Flexible Options</h3>
                <p className="text-muted-foreground">
                  Choose from subscriptions or one-time purchases to fit your needs
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Testimonials */}
        <section className="py-20">
          <div className="container mx-auto px-4">
            <h2 className="text-3xl md:text-4xl font-bold text-center mb-12">
              What Our Customers Say
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {testimonials.map((testimonial, index) => (
                <Card key={index} className="border-border shadow-md">
                  <CardContent className="p-6">
                    <div className="flex mb-4">
                      {[...Array(testimonial.rating)].map((_, i) => (
                        <Star key={i} className="h-5 w-5 fill-accent text-accent" />
                      ))}
                    </div>
                    <p className="text-muted-foreground mb-4 italic">
                      "{testimonial.text}"
                    </p>
                    <p className="font-semibold">— {testimonial.name}</p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
};

export default Landing;
