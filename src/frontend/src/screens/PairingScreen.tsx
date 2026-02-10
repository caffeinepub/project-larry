import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Alert, AlertDescription } from '@/components/ui/alert';
import { Progress } from '@/components/ui/progress';
import { Badge } from '@/components/ui/badge';
import { Tv, AlertCircle, CheckCircle2, Loader2, Link as LinkIcon } from 'lucide-react';
import { useSelectedTv } from '../hooks/useSelectedTv';
import { usePairing } from '../hooks/usePairing';
import { useTvConnection } from '../hooks/useTvConnection';
import { tvIdToString } from '../utils/tvId';

type PairingState = 'idle' | 'starting' | 'awaiting' | 'paired' | 'failed';

export default function PairingScreen() {
  const { selectedTv } = useSelectedTv();
  const { initiatePairing, confirmPairing, checkPairing, isPairing, pairingError } = usePairing();
  const { connect, connectionState } = useTvConnection();
  const [pairingState, setPairingState] = useState<PairingState>('idle');
  const [sessionKey, setSessionKey] = useState<string>('');

  const handleStartPairing = async () => {
    if (!selectedTv) return;

    setPairingState('starting');
    try {
      const request = await initiatePairing(selectedTv.id, 'challenge-' + Date.now());
      setSessionKey(request.secureSessionKey);
      setPairingState('awaiting');
    } catch (error) {
      setPairingState('failed');
    }
  };

  const handleConfirmPairing = async () => {
    if (!selectedTv || !sessionKey) return;

    try {
      const success = await confirmPairing(selectedTv.id, sessionKey);
      if (success) {
        setPairingState('paired');
      } else {
        setPairingState('failed');
      }
    } catch (error) {
      setPairingState('failed');
    }
  };

  const handleConnect = async () => {
    if (!selectedTv) return;
    await connect(selectedTv.id);
  };

  const getProgressValue = () => {
    switch (pairingState) {
      case 'idle': return 0;
      case 'starting': return 25;
      case 'awaiting': return 50;
      case 'paired': return 100;
      case 'failed': return 0;
      default: return 0;
    }
  };

  if (!selectedTv) {
    return (
      <div className="max-w-4xl mx-auto">
        <Card>
          <CardContent className="py-12 text-center">
            <Tv className="w-12 h-12 mx-auto mb-3 opacity-20" />
            <p className="text-muted-foreground">No TV selected</p>
            <p className="text-sm text-muted-foreground mt-1">
              Please select a TV from the Discovery screen first
            </p>
          </CardContent>
        </Card>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Tv className="w-5 h-5" />
            KeyDiscovery Pairing
          </CardTitle>
          <CardDescription>
            Establish a secure connection with {selectedTv.displayName}
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          {/* Selected TV Info */}
          <div className="p-4 rounded-lg bg-muted/50 space-y-2">
            <div className="flex items-center justify-between">
              <span className="text-sm font-medium">Selected TV</span>
              <Badge variant="outline">{selectedTv.status}</Badge>
            </div>
            <p className="text-lg font-semibold">{selectedTv.displayName}</p>
            <p className="text-xs text-muted-foreground font-mono">
              {tvIdToString(selectedTv.id)}
            </p>
          </div>

          {/* Pairing Progress */}
          {pairingState !== 'idle' && (
            <div className="space-y-3">
              <div className="flex items-center justify-between text-sm">
                <span className="font-medium">Pairing Progress</span>
                <span className="text-muted-foreground">
                  {pairingState === 'starting' && 'Initiating...'}
                  {pairingState === 'awaiting' && 'Awaiting confirmation...'}
                  {pairingState === 'paired' && 'Paired successfully'}
                  {pairingState === 'failed' && 'Failed'}
                </span>
              </div>
              <Progress value={getProgressValue()} className="h-2" />
            </div>
          )}

          {/* Status Messages */}
          {pairingState === 'starting' && (
            <Alert>
              <Loader2 className="h-4 w-4 animate-spin" />
              <AlertDescription>
                Initiating secure pairing with {selectedTv.displayName}...
              </AlertDescription>
            </Alert>
          )}

          {pairingState === 'awaiting' && (
            <Alert>
              <AlertCircle className="h-4 w-4" />
              <AlertDescription>
                Pairing initiated. Please confirm the pairing on your TV if prompted.
              </AlertDescription>
            </Alert>
          )}

          {pairingState === 'paired' && (
            <Alert className="border-green-500/50 bg-green-500/10">
              <CheckCircle2 className="h-4 w-4 text-green-500" />
              <AlertDescription className="text-green-500">
                Successfully paired with {selectedTv.displayName}!
              </AlertDescription>
            </Alert>
          )}

          {pairingState === 'failed' && pairingError && (
            <Alert variant="destructive">
              <AlertCircle className="h-4 w-4" />
              <AlertDescription>{pairingError}</AlertDescription>
            </Alert>
          )}

          {/* Action Buttons */}
          <div className="flex gap-3">
            {pairingState === 'idle' && (
              <Button
                onClick={handleStartPairing}
                disabled={isPairing}
                className="flex-1"
              >
                {isPairing ? (
                  <>
                    <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                    Starting...
                  </>
                ) : (
                  <>
                    <Tv className="w-4 h-4 mr-2" />
                    Start Pairing
                  </>
                )}
              </Button>
            )}

            {pairingState === 'awaiting' && (
              <Button
                onClick={handleConfirmPairing}
                disabled={isPairing}
                className="flex-1"
              >
                {isPairing ? (
                  <>
                    <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                    Confirming...
                  </>
                ) : (
                  <>
                    <CheckCircle2 className="w-4 h-4 mr-2" />
                    Confirm Pairing
                  </>
                )}
              </Button>
            )}

            {pairingState === 'paired' && (
              <Button
                onClick={handleConnect}
                disabled={connectionState === 'connecting' || connectionState === 'connected'}
                className="flex-1"
              >
                {connectionState === 'connecting' ? (
                  <>
                    <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                    Connecting...
                  </>
                ) : connectionState === 'connected' ? (
                  <>
                    <CheckCircle2 className="w-4 h-4 mr-2" />
                    Connected
                  </>
                ) : (
                  <>
                    <LinkIcon className="w-4 h-4 mr-2" />
                    Connect to TV
                  </>
                )}
              </Button>
            )}

            {pairingState === 'failed' && (
              <Button
                onClick={() => setPairingState('idle')}
                variant="outline"
                className="flex-1"
              >
                Try Again
              </Button>
            )}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
