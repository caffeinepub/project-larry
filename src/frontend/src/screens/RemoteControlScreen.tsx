import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Alert, AlertDescription } from '@/components/ui/alert';
import { Badge } from '@/components/ui/badge';
import { Gamepad2, AlertCircle } from 'lucide-react';
import { useSelectedTv } from '../hooks/useSelectedTv';
import { useTvConnection } from '../hooks/useTvConnection';
import RemoteButtonGrid from './components/RemoteButtonGrid';
import { tvIdToString } from '../utils/tvId';

export default function RemoteControlScreen() {
  const { selectedTv } = useSelectedTv();
  const { connectionState, sendCommand, commandError } = useTvConnection();

  if (!selectedTv) {
    return (
      <div className="max-w-4xl mx-auto">
        <Card>
          <CardContent className="py-12 text-center">
            <Gamepad2 className="w-12 h-12 mx-auto mb-3 opacity-20" />
            <p className="text-muted-foreground">No TV selected</p>
            <p className="text-sm text-muted-foreground mt-1">
              Please select and pair a TV first
            </p>
          </CardContent>
        </Card>
      </div>
    );
  }

  const isConnected = connectionState === 'connected';

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Gamepad2 className="w-5 h-5" />
            Remote Control
          </CardTitle>
          <CardDescription>
            Control {selectedTv.displayName} from your device
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          {/* TV Status */}
          <div className="p-4 rounded-lg bg-muted/50 space-y-2">
            <div className="flex items-center justify-between">
              <span className="text-sm font-medium">Connected TV</span>
              <Badge variant={isConnected ? 'default' : 'outline'}>
                {connectionState}
              </Badge>
            </div>
            <p className="text-lg font-semibold">{selectedTv.displayName}</p>
            <p className="text-xs text-muted-foreground font-mono">
              {tvIdToString(selectedTv.id)}
            </p>
          </div>

          {/* Connection Warning */}
          {!isConnected && (
            <Alert>
              <AlertCircle className="h-4 w-4" />
              <AlertDescription>
                Not connected to TV. Please pair and connect from the Pairing screen first.
              </AlertDescription>
            </Alert>
          )}

          {/* Command Error */}
          {commandError && (
            <Alert variant="destructive">
              <AlertCircle className="h-4 w-4" />
              <AlertDescription>{commandError}</AlertDescription>
            </Alert>
          )}

          {/* Remote Control Grid */}
          <RemoteButtonGrid
            onCommand={sendCommand}
            disabled={!isConnected}
          />
        </CardContent>
      </Card>
    </div>
  );
}
