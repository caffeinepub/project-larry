import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Alert, AlertDescription } from '@/components/ui/alert';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Radio, AlertCircle, Plus, Loader2 } from 'lucide-react';
import { useTvConnection } from '../hooks/useTvConnection';
import { useSelectedTv } from '../hooks/useSelectedTv';
import TvListItem from './components/TvListItem';
import type { TVDescriptor } from '../crossplatformcode/types';

export default function DeviceDiscoveryScreen() {
  const { discover, isScanning, scanError, discoveredTvs, canScan } = useTvConnection();
  const { selectedTv, setSelectedTv } = useSelectedTv();
  const [showManualAdd, setShowManualAdd] = useState(false);
  const [manualName, setManualName] = useState('');
  const [manualId, setManualId] = useState('');

  const handleScan = () => {
    discover();
  };

  const handleManualAdd = () => {
    if (!manualName.trim() || !manualId.trim()) return;

    const manualTv: TVDescriptor = {
      id: new TextEncoder().encode(manualId.trim()),
      displayName: manualName.trim(),
      status: 'discovered',
    };

    setSelectedTv(manualTv);
    setShowManualAdd(false);
    setManualName('');
    setManualId('');
  };

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Radio className="w-5 h-5" />
            Device Discovery
          </CardTitle>
          <CardDescription>
            Scan for nearby TVs or add a device manually
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          {!canScan && (
            <Alert>
              <AlertCircle className="h-4 w-4" />
              <AlertDescription>
                Automatic scanning is not available in this environment. Please add your TV manually.
              </AlertDescription>
            </Alert>
          )}

          <div className="flex gap-3">
            <Button
              onClick={handleScan}
              disabled={isScanning || !canScan}
              className="flex-1"
            >
              {isScanning ? (
                <>
                  <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                  Scanning...
                </>
              ) : (
                <>
                  <Radio className="w-4 h-4 mr-2" />
                  Scan for TVs
                </>
              )}
            </Button>
            <Button
              onClick={() => setShowManualAdd(true)}
              variant="outline"
            >
              <Plus className="w-4 h-4 mr-2" />
              Add Manually
            </Button>
          </div>

          {scanError && (
            <Alert variant="destructive">
              <AlertCircle className="h-4 w-4" />
              <AlertDescription>{scanError}</AlertDescription>
            </Alert>
          )}

          {discoveredTvs.length > 0 && (
            <div className="space-y-2">
              <h3 className="text-sm font-medium text-muted-foreground">
                Discovered Devices ({discoveredTvs.length})
              </h3>
              <div className="space-y-2">
                {discoveredTvs.map((tv) => (
                  <TvListItem
                    key={new TextDecoder().decode(tv.id)}
                    tv={tv}
                    isSelected={Boolean(selectedTv?.id && new TextDecoder().decode(selectedTv.id) === new TextDecoder().decode(tv.id))}
                    onSelect={() => setSelectedTv(tv)}
                  />
                ))}
              </div>
            </div>
          )}

          {selectedTv && (
            <div className="space-y-2">
              <h3 className="text-sm font-medium text-muted-foreground">Selected Device</h3>
              <TvListItem
                tv={selectedTv}
                isSelected={true}
                onSelect={() => {}}
              />
            </div>
          )}

          {!isScanning && discoveredTvs.length === 0 && !selectedTv && (
            <div className="text-center py-12 text-muted-foreground">
              <Radio className="w-12 h-12 mx-auto mb-3 opacity-20" />
              <p className="text-sm">No devices found</p>
              <p className="text-xs mt-1">Click "Scan for TVs" or add a device manually</p>
            </div>
          )}
        </CardContent>
      </Card>

      {/* Manual Add Dialog */}
      <Dialog open={showManualAdd} onOpenChange={setShowManualAdd}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Add TV Manually</DialogTitle>
            <DialogDescription>
              Enter your TV's information to add it manually
            </DialogDescription>
          </DialogHeader>
          <div className="space-y-4 py-4">
            <div className="space-y-2">
              <Label htmlFor="tv-name">TV Name</Label>
              <Input
                id="tv-name"
                placeholder="e.g., Living Room TV"
                value={manualName}
                onChange={(e) => setManualName(e.target.value)}
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="tv-id">TV Identifier</Label>
              <Input
                id="tv-id"
                placeholder="e.g., MAC address or device ID"
                value={manualId}
                onChange={(e) => setManualId(e.target.value)}
              />
            </div>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setShowManualAdd(false)}>
              Cancel
            </Button>
            <Button
              onClick={handleManualAdd}
              disabled={!manualName.trim() || !manualId.trim()}
            >
              Add Device
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}
