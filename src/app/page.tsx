import Image from 'next/image';
import Link from 'next/link';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Separator } from '@/components/ui/separator';
import { currentUser, posts, suggestions } from '@/lib/data';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import {
  Bookmark,
  Heart,
  Image as ImageIcon,
  MessageCircle,
  MoreHorizontal,
  Plus,
  Repeat2,
  Send,
  Video,
} from 'lucide-react';

export default function Home() {
  const userProfileImage = PlaceHolderImages.find(p => p.id === 'user-1');
  const postImages = {
    'post-1': PlaceHolderImages.find(p => p.id === 'post-1'),
    'post-2': PlaceHolderImages.find(p => p.id === 'post-2'),
  };

  return (
    <div className="container mx-auto grid grid-cols-1 gap-8 px-4 py-8 md:grid-cols-12">
      {/* Left Column */}
      <aside className="col-span-1 md:col-span-3">
        <Card>
          <CardHeader className="items-center text-center p-4">
            <Avatar className="h-20 w-20">
              <AvatarImage src={userProfileImage?.imageUrl} alt={currentUser.name} />
              <AvatarFallback>{currentUser.name.charAt(0)}</AvatarFallback>
            </Avatar>
            <Link href="/profile" className="font-headline text-xl font-bold hover:underline">
              {currentUser.name}
            </Link>
            <p className="text-sm text-muted-foreground">{currentUser.headline}</p>
          </CardHeader>
          <Separator />
          <CardContent className="p-4 text-sm">
            <div className="flex justify-between">
              <span className="text-muted-foreground">Connections</span>
              <span className="font-bold text-primary">{currentUser.connections}</span>
            </div>
            <p className="font-semibold text-foreground">Connect with alumni</p>
            <div className="mt-4 flex justify-between">
              <span className="text-muted-foreground">Profile views</span>
              <span className="font-bold text-primary">{currentUser.profileViews}</span>
            </div>
          </CardContent>
          <Separator />
          <CardContent className="p-4">
             <div className="flex items-center gap-2 text-sm">
                <Bookmark className="h-4 w-4" />
                <span className="font-semibold">My Items</span>
              </div>
          </CardContent>
        </Card>
      </aside>

      {/* Center Column */}
      <main className="col-span-1 md:col-span-6">
        <Card className="mb-8">
          <CardContent className="p-4">
            <div className="flex items-start gap-4">
              <Avatar>
                <AvatarImage src={userProfileImage?.imageUrl} />
                <AvatarFallback>{currentUser.name.charAt(0)}</AvatarFallback>
              </Avatar>
              <div className="w-full">
                <Input placeholder="Start a post" className="h-12"/>
                <div className="mt-4 flex justify-between">
                    <div className="flex gap-4">
                        <Button variant="ghost" size="sm"><ImageIcon className="mr-2 h-5 w-5 text-accent"/> Photo</Button>
                        <Button variant="ghost" size="sm"><Video className="mr-2 h-5 w-5 text-green-500"/> Video</Button>
                    </div>
                    <Button>Post</Button>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
        
        <div className="space-y-8">
          {posts.map((post) => {
            const author = suggestions.find(s => s.id === post.authorId);
            const postImage = postImages[post.id as keyof typeof postImages];

            return (
              <Card key={post.id}>
                <CardHeader className="p-4">
                  <div className="flex items-start justify-between">
                    <div className="flex items-center gap-4">
                      <Avatar>
                        <AvatarImage src={PlaceHolderImages.find(p => p.id === author?.avatarId)?.imageUrl} alt={author?.name} />
                        <AvatarFallback>{author?.name.charAt(0)}</AvatarFallback>
                      </Avatar>
                      <div>
                        <p className="font-headline font-semibold">{author?.name}</p>
                        <p className="text-xs text-muted-foreground">{author?.headline}</p>
                        <p className="text-xs text-muted-foreground">{post.timestamp}</p>
                      </div>
                    </div>
                    <Button variant="ghost" size="icon">
                      <MoreHorizontal className="h-5 w-5" />
                    </Button>
                  </div>
                </CardHeader>
                <CardContent className="px-4 pb-2">
                  <p className="text-sm">{post.content}</p>
                </CardContent>
                {postImage && (
                  <div className="px-4 pb-4">
                    <Image
                      src={postImage.imageUrl}
                      alt="Post image"
                      width={600}
                      height={400}
                      data-ai-hint={postImage.imageHint}
                      className="w-full rounded-lg"
                    />
                  </div>
                )}
                <div className="flex items-center justify-between p-2 px-4 text-xs text-muted-foreground">
                    <div>{post.likes} likes</div>
                    <div>{post.comments} comments</div>
                </div>
                <Separator className="mx-4"/>
                <CardContent className="p-2">
                  <div className="flex justify-around">
                    <Button variant="ghost" className="text-muted-foreground">
                      <Heart className="mr-2 h-5 w-5" /> Like
                    </Button>
                    <Button variant="ghost" className="text-muted-foreground">
                      <MessageCircle className="mr-2 h-5 w-5" /> Comment
                    </Button>
                    <Button variant="ghost" className="text-muted-foreground">
                      <Repeat2 className="mr-2 h-5 w-5" /> Repost
                    </Button>
                    <Button variant="ghost" className="text-muted-foreground">
                      <Send className="mr-2 h-5 w-5" /> Send
                    </Button>
                  </div>
                </CardContent>
              </Card>
            )
          })}
        </div>
      </main>

      {/* Right Column */}
      <aside className="col-span-1 md:col-span-3">
        <Card>
          <CardHeader>
            <CardTitle className="text-base font-headline">Add to your feed</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            {suggestions.slice(0, 3).map((person) => (
              <div key={person.id} className="flex items-start gap-4">
                <Avatar>
                  <AvatarImage src={PlaceHolderImages.find(p => p.id === person.avatarId)?.imageUrl} alt={person.name} />
                  <AvatarFallback>{person.name.charAt(0)}</AvatarFallback>
                </Avatar>
                <div>
                  <p className="font-semibold">{person.name}</p>
                  <p className="text-xs text-muted-foreground">{person.headline}</p>
                  <Button variant="outline" size="sm" className="mt-1 h-8">
                    <Plus className="mr-1 h-4 w-4" /> Follow
                  </Button>
                </div>
              </div>
            ))}
          </CardContent>
        </Card>
      </aside>
    </div>
  );
}
