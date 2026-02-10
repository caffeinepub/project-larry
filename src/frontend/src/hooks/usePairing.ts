import { useState } from 'react';
import { useInitiatePairing, useConfirmPairing, useCheckPairing } from './useQueries';
import type { TVId, TVPairingRequest } from '../backend';

export function usePairing() {
  const [pairingError, setPairingError] = useState<string | null>(null);
  const initiateMutation = useInitiatePairing();
  const confirmMutation = useConfirmPairing();
  const checkMutation = useCheckPairing();

  const initiatePairing = async (tv: TVId, challenge: string): Promise<TVPairingRequest> => {
    setPairingError(null);
    try {
      const result = await initiateMutation.mutateAsync({ tv, challenge });
      return result;
    } catch (error: any) {
      setPairingError(error.message || 'Failed to initiate pairing');
      throw error;
    }
  };

  const confirmPairing = async (tv: TVId, sessionKey: string): Promise<boolean> => {
    setPairingError(null);
    try {
      const result = await confirmMutation.mutateAsync({ tv, sessionKey });
      return result;
    } catch (error: any) {
      setPairingError(error.message || 'Failed to confirm pairing');
      throw error;
    }
  };

  const checkPairing = async (tvId: TVId): Promise<boolean> => {
    try {
      const result = await checkMutation.mutateAsync(tvId);
      return result;
    } catch (error) {
      return false;
    }
  };

  return {
    initiatePairing,
    confirmPairing,
    checkPairing,
    isPairing: initiateMutation.isPending || confirmMutation.isPending,
    pairingError,
  };
}
