import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { User } from "@/lib/data";
import { PlaceHolderImages } from "@/lib/placeholder-images";
import { cn } from "@/lib/utils";

type UserAvatarProps = {
  user: Pick<User, 'name' | 'avatarId'>;
  className?: string;
}

export function UserAvatar({ user, className }: UserAvatarProps) {
  const avatarImage = PlaceHolderImages.find(p => p.id === user.avatarId);
  return (
    <Avatar className={cn(className)}>
      <AvatarImage src={avatarImage?.imageUrl} alt={user.name} />
      <AvatarFallback>{user.name.charAt(0)}</AvatarFallback>
    </Avatar>
  )
}
