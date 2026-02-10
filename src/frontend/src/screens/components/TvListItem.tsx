import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Tv, Check } from 'lucide-react';
import type { TVDescriptor } from '../../crossplatformcode/types';
import { tvIdToString } from '../../utils/tvId';

interface TvListItemProps {
  tv: TVDescriptor;
  isSelected: boolean;
  onSelect: () => void;
}

export default function TvListItem({ tv, isSelected, onSelect }: TvListItemProps) {
  const getStatusVariant = (status: TVDescriptor['status']) => {
    switch (status) {
      case 'paired': return 'default';
      case 'connected': return 'default';
      case 'discovered': return 'outline';
      default: return 'outline';
    }
  };

  return (
    <Card
      className={`cursor-pointer transition-all hover:bg-accent/50 ${
        isSelected ? 'ring-2 ring-accent bg-accent/20' : ''
      }`}
      onClick={onSelect}
    >
      <div className="p-4 flex items-center gap-4">
        <div className={`w-10 h-10 rounded-lg flex items-center justify-center ${
          isSelected ? 'bg-accent' : 'bg-muted'
        }`}>
          {isSelected ? (
            <Check className="w-5 h-5 text-accent-foreground" />
          ) : (
            <Tv className="w-5 h-5 text-muted-foreground" />
          )}
        </div>
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2 mb-1">
            <h3 className="font-semibold truncate">{tv.displayName}</h3>
            <Badge variant={getStatusVariant(tv.status)} className="text-xs">
              {tv.status}
            </Badge>
          </div>
          <p className="text-xs text-muted-foreground font-mono truncate">
            {tvIdToString(tv.id)}
          </p>
        </div>
      </div>
    </Card>
  );
}
