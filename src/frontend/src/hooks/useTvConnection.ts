import { useState, useCallback } from 'react';
import { getAdapter } from '../crossplatformcode/getAdapter';
import type { TVDescriptor, TVId } from '../crossplatformcode/types';

type ConnectionState = 'disconnected' | 'connecting' | 'connected' | 'error';

export function useTvConnection() {
  const [discoveredTvs, setDiscoveredTvs] = useState<TVDescriptor[]>([]);
  const [isScanning, setIsScanning] = useState(false);
  const [scanError, setScanError] = useState<string | null>(null);
  const [connectionState, setConnectionState] = useState<ConnectionState>('disconnected');
  const [commandError, setCommandError] = useState<string | null>(null);

  const adapter = getAdapter();
  const canScan = adapter.canScan();

  const discover = useCallback(async () => {
    setIsScanning(true);
    setScanError(null);
    try {
      const tvs = await adapter.discover();
      setDiscoveredTvs(tvs);
    } catch (error: any) {
      setScanError(error.message || 'Failed to discover devices');
    } finally {
      setIsScanning(false);
    }
  }, [adapter]);

  const connect = useCallback(async (tvId: TVId) => {
    setConnectionState('connecting');
    setCommandError(null);
    try {
      await adapter.connect(tvId);
      setConnectionState('connected');
    } catch (error: any) {
      setConnectionState('error');
      setCommandError(error.message || 'Failed to connect');
    }
  }, [adapter]);

  const disconnect = useCallback(async () => {
    try {
      await adapter.disconnect();
      setConnectionState('disconnected');
    } catch (error: any) {
      setCommandError(error.message || 'Failed to disconnect');
    }
  }, [adapter]);

  const sendCommand = useCallback(async (command: string) => {
    setCommandError(null);
    try {
      await adapter.sendCommand(command);
    } catch (error: any) {
      setCommandError(error.message || 'Failed to send command');
      throw error;
    }
  }, [adapter]);

  return {
    discover,
    connect,
    disconnect,
    sendCommand,
    discoveredTvs,
    isScanning,
    scanError,
    connectionState,
    commandError,
    canScan,
  };
}
