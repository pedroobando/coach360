import Link from 'next/link';
import { Card, CardContent, CardHeader } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Star, Clock, Dumbbell, Apple } from 'lucide-react';
import type { PlanWithCoach } from './actions';

interface PlanCardProps {
  plan: PlanWithCoach;
  showCoach?: boolean;
}

export function PlanCard({ plan, showCoach = true }: PlanCardProps) {
  const isFree = plan.isFree || plan.price === 0;

  return (
    <Card className="group overflow-hidden transition-all hover:shadow-lg">
      <Link href={`/planes/${plan.id}`}>
        <CardHeader className="p-0">
          <div className="relative h-48 bg-gradient-to-br from-primary/20 to-secondary/20">
            <div className="absolute inset-0 flex items-center justify-center">
              {plan.planCategory === 'nutrition' ? (
                <Apple className="h-16 w-16 text-primary/40" />
              ) : (
                <Dumbbell className="h-16 w-16 text-primary/40" />
              )}
            </div>
            {isFree && (
              <Badge className="absolute right-3 top-3 bg-green-500 hover:bg-green-600">
                GRATIS
              </Badge>
            )}
          </div>
        </CardHeader>
      </Link>

      <CardContent className="p-4">
        <div className="mb-3 flex items-center gap-2">
          <Badge variant="outline" className="text-xs">
            {plan.planCategory === 'training' ? 'Entrenamiento' : 'Nutrición'}
          </Badge>
          {plan.discipline && (
            <Badge variant="secondary" className="text-xs">
              {plan.discipline}
            </Badge>
          )}
        </div>

        <Link href={`/planes/${plan.id}`}>
          <h3 className="mb-2 line-clamp-2 text-lg font-semibold group-hover:text-primary">
            {plan.title}
          </h3>
        </Link>

        <p className="mb-4 line-clamp-2 text-sm text-muted-foreground">
          {plan.description}
        </p>

        <div className="mb-4 flex items-center gap-4 text-sm text-muted-foreground">
          <div className="flex items-center gap-1">
            <Clock className="h-4 w-4" />
            <span>{plan.durationWeeks} semanas</span>
          </div>
          {plan.reviewCount > 0 && (
            <div className="flex items-center gap-1">
              <Star className="h-4 w-4 fill-yellow-400 text-yellow-400" />
              <span>
                {plan.averageRating.toFixed(1)} ({plan.reviewCount})
              </span>
            </div>
          )}
        </div>

        {showCoach && (
          <div className="mb-4 flex items-center gap-2">
            <Avatar className="h-8 w-8">
              <AvatarImage src={plan.coach.avatarUrl || ''} />
              <AvatarFallback>{plan.coach.fullName[0]}</AvatarFallback>
            </Avatar>
            <div className="flex flex-col">
              <span className="text-sm font-medium">{plan.coach.fullName}</span>
              {plan.coach.averageRating > 0 && (
                <div className="flex items-center gap-1 text-xs text-muted-foreground">
                  <Star className="h-3 w-3 fill-yellow-400 text-yellow-400" />
                  <span>{plan.coach.averageRating.toFixed(1)}</span>
                </div>
              )}
            </div>
          </div>
        )}

        <div className="flex items-center justify-between">
          <div className="text-xl font-bold">
            {isFree ? (
              <span className="text-green-600">Gratis</span>
            ) : (
              <span>
                {plan.currency === 'USD' ? '$' : plan.currency}{plan.price}
              </span>
            )}
          </div>
          <Link href={`/planes/${plan.id}`}>
            <Button size="sm">Ver detalles</Button>
          </Link>
        </div>
      </CardContent>
    </Card>
  );
}
