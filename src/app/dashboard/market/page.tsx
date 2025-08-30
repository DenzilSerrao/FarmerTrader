import Image from 'next/image';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Search, MapPin } from 'lucide-react';

export default function MarketPage() {
  const products = [
    { name: 'Organic Tomatoes', price: '2.99/lb', farmer: 'Green Valley Farms', location: 'Sonoma, CA', image: 'https://picsum.photos/400/300?random=1', dataAiHint: 'tomatoes' },
    { name: 'Fresh Carrots', price: '1.50/bunch', farmer: 'Sunrise Meadows', location: 'Ocala, FL', image: 'https://picsum.photos/400/300?random=2', dataAiHint: 'carrots' },
    { name: 'Sweet Corn', price: '0.75/ear', farmer: 'Golden Acre', location: 'Ames, IA', image: 'https://picsum.photos/400/300?random=3', dataAiHint: 'corn' },
    { name: 'Crisp Apples', price: '3.50/lb', farmer: 'Orchard Hill', location: 'Yakima, WA', image: 'https://picsum.photos/400/300?random=4', dataAiHint: 'apples' },
    { name: 'Kale Bunch', price: '2.25/bunch', farmer: 'Green Valley Farms', location: 'Sonoma, CA', image: 'https://picsum.photos/400/300?random=5', dataAiHint: 'kale' },
    { name: 'Red Potatoes', price: '1.99/lb', farmer: 'Sunrise Meadows', location: 'Ocala, FL', image: 'https://picsum.photos/400/300?random=6', dataAiHint: 'potatoes' },
  ];

  return (
    <div className="flex flex-col gap-6">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-bold tracking-tight">Marketplace</h1>
          <p className="text-muted-foreground">Find fresh produce from local farmers.</p>
        </div>
        <div className="flex gap-2 w-full sm:w-auto">
          <div className="relative flex-1">
            <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
            <Input type="search" placeholder="Search for crops..." className="pl-8 sm:w-[300px]" />
          </div>
          <Select>
            <SelectTrigger className="w-[180px]">
              <SelectValue placeholder="Filter by category" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="vegetables">Vegetables</SelectItem>
              <SelectItem value="fruits">Fruits</SelectItem>
              <SelectItem value="grains">Grains</SelectItem>
            </SelectContent>
          </Select>
        </div>
      </div>
      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        {products.map((product, index) => (
          <Card key={index} className="flex flex-col">
            <CardHeader className="p-0">
              <div className="relative h-48 w-full">
                <Image
                  src={product.image}
                  alt={product.name}
                  fill
                  className="object-cover rounded-t-lg"
                  data-ai-hint={product.dataAiHint}
                />
              </div>
              <div className="p-6">
                 <CardTitle>{product.name}</CardTitle>
                 <CardDescription className="mt-1">{product.farmer}</CardDescription>
              </div>
            </CardHeader>
            <CardContent className="flex-grow">
               <div className="flex items-center text-sm text-muted-foreground">
                 <MapPin className="mr-1 h-4 w-4" />
                 {product.location}
               </div>
            </CardContent>
            <CardFooter className="flex items-center justify-between">
              <p className="text-lg font-semibold text-primary">{product.price}</p>
              <Button>Add to Cart</Button>
            </CardFooter>
          </Card>
        ))}
      </div>
    </div>
  );
}
