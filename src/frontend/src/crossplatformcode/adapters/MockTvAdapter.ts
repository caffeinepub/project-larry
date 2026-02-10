import type { TVConnectionAdapter, TVDescriptor, TVId } from '../types';

export class MockTvAdapter implements TVConnectionAdapter {
  private mockTvs: TVDescriptor[] = [
    {
      id: new TextEncoder().encode('mock-tv-001'),
      displayName: 'Living Room Samsung TV',
      status: 'discovered',
    },
    {
      id: new TextEncoder().encode('mock-tv-002'),
      displayName: 'Bedroom LG TV',
      status: 'discovered',
    },
    {
      id: new TextEncoder().encode('mock-tv-003'),
      displayName: 'Kitchen Sony TV',
      status: 'discovered',
    },
  ];

  private connectedTv: TVId | null = null;
  private lastCommand: string | null = null;

  canScan(): boolean {
    return true;
  }

  async discover(): Promise<TVDescriptor[]> {
    // Simulate network delay
    await new Promise((resolve) => setTimeout(resolve, 1500));
    return [...this.mockTvs];
  }

  async pair(tvId: TVId, challenge: string): Promise<string> {
    await new Promise((resolve) => setTimeout(resolve, 500));
    return 'mock-session-key-' + Date.now();
  }

  async connect(tvId: TVId): Promise<void> {
    await new Promise((resolve) => setTimeout(resolve, 800));
    this.connectedTv = tvId;
  }

  async disconnect(): Promise<void> {
    await new Promise((resolve) => setTimeout(resolve, 300));
    this.connectedTv = null;
  }

  async sendCommand(command: string): Promise<void> {
    if (!this.connectedTv) {
      throw new Error('Not connected to any TV');
    }
    await new Promise((resolve) => setTimeout(resolve, 100));
    this.lastCommand = command;
    console.log('Mock TV received command:', command);
  }

  getLastCommand(): string | null {
    return this.lastCommand;
  }
}
