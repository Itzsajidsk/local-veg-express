import { ShoppingCart } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardFooter } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Link } from "react-router-dom";
import { toast } from "sonner";

interface ProductCardProps {
  id: string;
  name: string;
  price: number;
  unit: string;
  image: string;
  organic?: boolean;
  farmer?: string;
}

export const ProductCard = ({ id, name, price, unit, image, organic, farmer }: ProductCardProps) => {
  const handleAddToCart = (e: React.MouseEvent) => {
    e.preventDefault();
    toast.success(`${name} added to cart!`);
  };

  return (
    <Link to={`/product/${id}`}>
      <Card className="group overflow-hidden hover:shadow-lg transition-all duration-300 border-border h-full">
        <div className="aspect-square overflow-hidden bg-muted">
          <img
            src={image}
            alt={name}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
          />
        </div>
        <CardContent className="p-4">
          <div className="flex items-start justify-between gap-2 mb-2">
            <h3 className="font-semibold text-lg text-foreground group-hover:text-primary transition-colors">
              {name}
            </h3>
            {organic && (
              <Badge variant="secondary" className="shrink-0">
                Organic
              </Badge>
            )}
          </div>
          {farmer && (
            <p className="text-xs text-muted-foreground mb-2">
              From {farmer}
            </p>
          )}
          <p className="text-xl font-bold text-primary">
            ${price.toFixed(2)}
            <span className="text-sm font-normal text-muted-foreground"> / {unit}</span>
          </p>
        </CardContent>
        <CardFooter className="p-4 pt-0">
          <Button 
            onClick={handleAddToCart}
            className="w-full"
            size="sm"
          >
            <ShoppingCart className="mr-2 h-4 w-4" />
            Add to Cart
          </Button>
        </CardFooter>
      </Card>
    </Link>
  );
};
