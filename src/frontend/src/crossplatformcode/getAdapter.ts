import type { TVConnectionAdapter } from './types';
import { MockTvAdapter } from './adapters/MockTvAdapter';
import { WebUnsupportedAdapter } from './adapters/WebUnsupportedAdapter';

let adapterInstance: TVConnectionAdapter | null = null;

export function getAdapter(): TVConnectionAdapter {
  if (adapterInstance) {
    return adapterInstance;
  }

  // For development, use the mock adapter
  // In production, this would detect the environment and choose the appropriate adapter
  const useMock = import.meta.env.DEV || true; // Always use mock for now

  if (useMock) {
    adapterInstance = new MockTvAdapter();
  } else {
    adapterInstance = new WebUnsupportedAdapter();
  }

  return adapterInstance;
}
