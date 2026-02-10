export type TVId = Uint8Array;

export type TVStatus = 'discovered' | 'paired' | 'connected';

export interface TVDescriptor {
  id: TVId;
  displayName: string;
  status: TVStatus;
}

export interface TVConnectionAdapter {
  discover(): Promise<TVDescriptor[]>;
  pair(tvId: TVId, challenge: string): Promise<string>;
  connect(tvId: TVId): Promise<void>;
  disconnect(): Promise<void>;
  sendCommand(command: string): Promise<void>;
  canScan(): boolean;
}
