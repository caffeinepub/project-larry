import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { useActor } from './useActor';
import type { UserProfile, TVId, TVPairingRequest } from '../backend';
import { toast } from 'sonner';

export function useGetCallerUserProfile() {
  const { actor, isFetching: actorFetching } = useActor();

  const query = useQuery<UserProfile | null>({
    queryKey: ['currentUserProfile'],
    queryFn: async () => {
      if (!actor) throw new Error('Actor not available');
      return actor.getCallerUserProfile();
    },
    enabled: !!actor && !actorFetching,
    retry: false,
  });

  return {
    ...query,
    isLoading: actorFetching || query.isLoading,
    isFetched: !!actor && query.isFetched,
  };
}

export function useSaveCallerUserProfile() {
  const { actor } = useActor();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (profile: UserProfile) => {
      if (!actor) throw new Error('Actor not available');
      await actor.saveCallerUserProfile(profile);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['currentUserProfile'] });
      toast.success('Profile saved successfully');
    },
    onError: (error: Error) => {
      toast.error('Failed to save profile: ' + error.message);
    },
  });
}

export function useInitiatePairing() {
  const { actor } = useActor();

  return useMutation({
    mutationFn: async ({ tv, challenge }: { tv: TVId; challenge: string }) => {
      if (!actor) throw new Error('Actor not available');
      return actor.initiatePairing(tv, challenge);
    },
  });
}

export function useConfirmPairing() {
  const { actor } = useActor();

  return useMutation({
    mutationFn: async ({ tv, sessionKey }: { tv: TVId; sessionKey: string }) => {
      if (!actor) throw new Error('Actor not available');
      return actor.confirmPairing(tv, sessionKey);
    },
  });
}

export function useCheckPairing() {
  const { actor } = useActor();

  return useMutation({
    mutationFn: async (tvId: TVId) => {
      if (!actor) throw new Error('Actor not available');
      return actor.isPaired(tvId);
    },
  });
}
