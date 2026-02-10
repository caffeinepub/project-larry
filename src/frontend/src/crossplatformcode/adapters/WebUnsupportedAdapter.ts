import type { TVConnectionAdapter, TVDescriptor, TVId } from '../types';

export class WebUnsupportedAdapter implements TVConnectionAdapter {
  canScan(): boolean {
    return false;
  }

  async discover(): Promise<TVDescriptor[]> {
    throw new Error('Device scanning is not supported in this environment. Please add your TV manually.');
  }

  async pair(tvId: TVId, challenge: string): Promise<string> {
    throw new Error('Pairing is not supported in this environment.');
  }

  async connect(tvId: TVId): Promise<void> {
    throw new Error('Connection is not supported in this environment.');
  }

  async disconnect(): Promise<void> {
    throw new Error('Disconnect is not supported in this environment.');
  }

  async sendCommand(command: string): Promise<void> {
    throw new Error('Sending commands is not supported in this environment.');
  }
}
