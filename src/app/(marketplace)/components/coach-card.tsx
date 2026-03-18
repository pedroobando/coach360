import Link from 'next/link';
import { Card, CardContent } from '@/components/ui/card';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Badge } from '@/components/ui/badge';
import { Star, MapPin, BookOpen } from 'lucide-react';

interface CoachCardProps {
  coach: {
    id: string;
    fullName: string | null;
    avatarUrl: string | null;
    bio: string | null;
    city: string | null;
    country: string | null;
    averageRating: number;
    totalPlans: number;
  };
}

export function CoachCard({ coach }: CoachCardProps) {
  return (
    <Link href={`/coaches/${coach.id}`}>
      <Card className="group overflow-hidden transition-all hover:shadow-lg">
        <CardContent className="p-6">
          <div className="flex flex-col items-center text-center">
            <Avatar className="mb-4 h-20 w-20">
              <AvatarImage src={coach.avatarUrl || ''} />
              <AvatarFallback className="text-2xl">
                {coach.fullName?.[0] || 'C'}
              </AvatarFallback>
            </Avatar>

            <h3 className="mb-1 text-lg font-semibold group-hover:text-primary">
              {coach.fullName || 'Coach'}
            </h3>

            {(coach.city || coach.country) && (
              <div className="mb-2 flex items-center gap-1 text-sm text-muted-foreground">
                <MapPin className="h-3 w-3" />
                <span>
                  {coach.city}
                  {coach.city && coach.country ? ', ' : ''}
                  {coach.country}
                </span>
              </div>
            )}

            {coach.bio && (
              <p className="mb-4 line-clamp-2 text-sm text-muted-foreground">
                {coach.bio}
              </p>
            )}

            <div className="flex items-center gap-4">
              {coach.averageRating > 0 && (
                <div className="flex items-center gap-1">
                  <Star className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                  <span className="font-medium">{coach.averageRating.toFixed(1)}</span>
                </div>
              )}

              <div className="flex items-center gap-1 text-muted-foreground">
                <BookOpen className="h-4 w-4" />
                <span>{coach.totalPlans} planes</span>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>
    </Link>
  );
}
