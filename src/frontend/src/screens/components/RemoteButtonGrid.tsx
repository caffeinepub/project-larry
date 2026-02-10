import { Button } from '@/components/ui/button';
import {
  ChevronUp,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  Circle,
  ArrowLeft,
  Home,
  VolumeX,
  Volume2,
  Volume1,
} from 'lucide-react';

interface RemoteButtonGridProps {
  onCommand: (command: string) => Promise<void>;
  disabled: boolean;
}

export default function RemoteButtonGrid({ onCommand, disabled }: RemoteButtonGridProps) {
  const handleCommand = async (command: string) => {
    if (disabled) return;
    await onCommand(command);
  };

  return (
    <div className="space-y-6">
      {/* Navigation Pad */}
      <div className="space-y-2">
        <h3 className="text-sm font-medium text-muted-foreground">Navigation</h3>
        <div className="grid grid-cols-3 gap-2 max-w-xs mx-auto">
          <div />
          <Button
            size="lg"
            variant="outline"
            onClick={() => handleCommand('UP')}
            disabled={disabled}
            className="h-16"
          >
            <ChevronUp className="w-6 h-6" />
          </Button>
          <div />
          
          <Button
            size="lg"
            variant="outline"
            onClick={() => handleCommand('LEFT')}
            disabled={disabled}
            className="h-16"
          >
            <ChevronLeft className="w-6 h-6" />
          </Button>
          <Button
            size="lg"
            onClick={() => handleCommand('OK')}
            disabled={disabled}
            className="h-16"
          >
            <Circle className="w-6 h-6" />
          </Button>
          <Button
            size="lg"
            variant="outline"
            onClick={() => handleCommand('RIGHT')}
            disabled={disabled}
            className="h-16"
          >
            <ChevronRight className="w-6 h-6" />
          </Button>
          
          <div />
          <Button
            size="lg"
            variant="outline"
            onClick={() => handleCommand('DOWN')}
            disabled={disabled}
            className="h-16"
          >
            <ChevronDown className="w-6 h-6" />
          </Button>
          <div />
        </div>
      </div>

      {/* Control Buttons */}
      <div className="space-y-2">
        <h3 className="text-sm font-medium text-muted-foreground">Controls</h3>
        <div className="grid grid-cols-2 gap-3 max-w-xs mx-auto">
          <Button
            variant="outline"
            onClick={() => handleCommand('BACK')}
            disabled={disabled}
            className="h-12"
          >
            <ArrowLeft className="w-5 h-5 mr-2" />
            Back
          </Button>
          <Button
            variant="outline"
            onClick={() => handleCommand('HOME')}
            disabled={disabled}
            className="h-12"
          >
            <Home className="w-5 h-5 mr-2" />
            Home
          </Button>
        </div>
      </div>

      {/* Volume Controls */}
      <div className="space-y-2">
        <h3 className="text-sm font-medium text-muted-foreground">Volume</h3>
        <div className="grid grid-cols-3 gap-3 max-w-xs mx-auto">
          <Button
            variant="outline"
            onClick={() => handleCommand('VOLUME_DOWN')}
            disabled={disabled}
            className="h-12"
          >
            <Volume1 className="w-5 h-5" />
          </Button>
          <Button
            variant="outline"
            onClick={() => handleCommand('MUTE')}
            disabled={disabled}
            className="h-12"
          >
            <VolumeX className="w-5 h-5" />
          </Button>
          <Button
            variant="outline"
            onClick={() => handleCommand('VOLUME_UP')}
            disabled={disabled}
            className="h-12"
          >
            <Volume2 className="w-5 h-5" />
          </Button>
        </div>
      </div>
    </div>
  );
}
