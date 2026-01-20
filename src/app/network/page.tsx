import Link from 'next/link';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { connectionRequests, suggestions } from '@/lib/data';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { Check, UserPlus, X } from 'lucide-react';

export default function NetworkPage() {
  return (
    <div className="container mx-auto px-4 py-8">
      <div className="grid grid-cols-1 gap-8 md:grid-cols-12">
        <div className="col-span-1 md:col-span-4">
            <Card>
                <CardHeader>
                    <CardTitle className="font-headline text-lg">Invitations</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                    {connectionRequests.map((req) => (
                        <div key={req.id} className="flex items-center justify-between">
                             <div className="flex items-center gap-3">
                                <Avatar>
                                    <AvatarImage src={PlaceHolderImages.find(p => p.id === req.avatarId)?.imageUrl} alt={req.name} />
                                    <AvatarFallback>{req.name.charAt(0)}</AvatarFallback>
                                </Avatar>
                                <div>
                                    <p className="font-semibold">{req.name}</p>
                                    <p className="text-xs text-muted-foreground">{req.headline}</p>
                                </div>
                            </div>
                            <div className='flex gap-2'>
                                <Button variant="outline" size="icon" className='h-8 w-8 rounded-full'>
                                    <Check className="h-4 w-4" />
                                </Button>
                                <Button variant="ghost" size="icon" className='h-8 w-8 rounded-full'>
                                    <X className="h-4 w-4" />
                                </Button>
                            </div>
                        </div>
                    ))}
                </CardContent>
            </Card>
        </div>
        <div className="col-span-1 md:col-span-8">
            <Card>
                <CardHeader>
                    <CardTitle className="font-headline text-lg">People you may know</CardTitle>
                </CardHeader>
                <CardContent className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
                    {suggestions.map((person) => (
                    <Card key={person.id} className="text-center">
                        <CardHeader className="items-center p-4">
                            <Avatar className="h-20 w-20">
                                <AvatarImage src={PlaceHolderImages.find(p => p.id === person.avatarId)?.imageUrl} alt={person.name} />
                                <AvatarFallback>{person.name.charAt(0)}</AvatarFallback>
                            </Avatar>
                        </CardHeader>
                        <CardContent className="p-4 pt-0">
                            <Link href={`/profile/${person.id}`} className="font-semibold hover:underline">
                                {person.name}
                            </Link>
                            <p className="text-xs text-muted-foreground">{person.headline}</p>
                        </CardContent>
                        <CardFooter className="p-4">
                            <Button variant="outline" className="w-full">
                                <UserPlus className="mr-2 h-4 w-4" /> Connect
                            </Button>
                        </CardFooter>
                    </Card>
                    ))}
                </CardContent>
            </Card>
        </div>
      </div>
    </div>
  );
}
