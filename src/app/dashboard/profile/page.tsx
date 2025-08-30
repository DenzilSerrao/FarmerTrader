import Image from 'next/image';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Separator } from '@/components/ui/separator';
import { CreditCard, Edit, Star, Verified } from 'lucide-react';

export default function ProfilePage() {
  const reviews = [
    {
      id: 1,
      author: 'Happy Buyer',
      rating: 5,
      comment: 'The best tomatoes I have ever had! So fresh and flavorful.',
      date: '2023-10-20',
    },
    {
      id: 2,
      author: 'Restaurant Owner',
      rating: 5,
      comment: 'Reliable source for high-quality organic vegetables. My customers love it.',
      date: '2023-10-18',
    },
    {
      id: 3,
      author: 'Local Grocer',
      rating: 4,
      comment: 'Good quality carrots, but the delivery was a day late.',
      date: '2023-09-05',
    },
  ];

  return (
    <div className="flex flex-col gap-8">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">My Profile</h1>
          <p className="text-muted-foreground">
            This is how others see your profile.
          </p>
        </div>
        <Button variant="outline">
          <Edit className="mr-2 h-4 w-4" />
          Edit Profile
        </Button>
      </div>

      <div className="grid grid-cols-1 gap-8 lg:grid-cols-3">
        <div className="lg:col-span-1 flex flex-col gap-8">
            {/* Profile Card */}
            <Card>
                <CardHeader className="flex flex-col items-center text-center p-6">
                <Avatar className="h-24 w-24 mb-4">
                    <AvatarImage src="https://picsum.photos/200" alt="Farmer" data-ai-hint="person" />
                    <AvatarFallback>MR</AvatarFallback>
                </Avatar>
                <CardTitle className="text-2xl">Max Robinson</CardTitle>
                <CardDescription asChild>
                  <div className="flex items-center gap-2">
                    Green Valley Farms
                    <Badge variant="secondary" className="flex items-center gap-1">
                      <Verified className="h-3 w-3" /> Verified
                    </Badge>
                  </div>
                </CardDescription>
                </CardHeader>
                <CardContent className="text-center text-sm text-muted-foreground px-6 pb-6">
                    <p>
                        Specializing in organic, sun-ripened tomatoes and leafy greens. Committed to sustainable farming practices in Sonoma, CA.
                    </p>
                </CardContent>
            </Card>

            {/* Wallet/Payment Card */}
            <Card>
                <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                        <CreditCard className="h-5 w-5 text-primary" />
                        Wallet & Payments
                    </CardTitle>
                    <CardDescription>Manage your payment methods.</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                    <div className="flex items-center justify-between rounded-lg border p-3">
                        <div className='flex items-center gap-3'>
                            <Image src="https://placehold.co/40x25/black/white?text=VISA" alt="Visa" width={40} height={25} data-ai-hint="visa card" />
                            <span className="font-medium">Visa ending in 1234</span>
                        </div>
                        <Button variant="ghost" size="sm">Remove</Button>
                    </div>
                    <Button className="w-full">Add Payment Method</Button>
                </CardContent>
            </Card>
        </div>

        {/* Ratings & Reviews Card */}
        <div className="lg:col-span-2">
            <Card>
                <CardHeader>
                <CardTitle>Ratings & Reviews</CardTitle>
                <CardDescription>What others are saying about you.</CardDescription>
                </CardHeader>
                <CardContent className="space-y-6">
                <div className="flex items-center gap-4">
                    <span className="text-4xl font-bold">4.7</span>
                    <div className="flex items-center">
                    {[...Array(5)].map((_, i) => (
                        <Star key={i} className={`h-6 w-6 ${i < 4.7 ? 'text-primary fill-primary' : 'text-muted-foreground'}`} />
                    ))}
                    </div>
                    <p className="text-muted-foreground">based on {reviews.length} reviews</p>
                </div>
                <Separator />
                <div className="space-y-6">
                    {reviews.map((review) => (
                    <div key={review.id} className="grid grid-cols-[auto_1fr] gap-x-4">
                        <Avatar className="h-10 w-10">
                            <AvatarFallback>{review.author.charAt(0)}</AvatarFallback>
                        </Avatar>
                        <div>
                            <div className="flex items-center justify-between">
                                <p className="font-semibold">{review.author}</p>
                                <div className="flex items-center">
                                    {[...Array(5)].map((_, i) => (
                                    <Star
                                        key={i}
                                        className={`h-4 w-4 ${i < review.rating ? 'text-primary fill-primary' : 'text-muted-foreground'}`}
                                    />
                                    ))}
                                </div>
                            </div>
                            <p className="text-sm text-muted-foreground">{review.date}</p>
                            <p className="mt-2 text-sm">{review.comment}</p>
                        </div>
                    </div>
                    ))}
                </div>
                </CardContent>
            </Card>
        </div>
      </div>
    </div>
  );
}
