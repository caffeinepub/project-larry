import type { Principal } from "@icp-sdk/core/principal";
export interface Some<T> {
    __kind__: "Some";
    value: T;
}
export interface None {
    __kind__: "None";
}
export type Option<T> = Some<T> | None;
export interface TVPairingRequest {
    tv: TVId;
    initiator: Principal;
    nonce: string;
    timestamp: Time;
    secureSessionKey: string;
}
export type Time = bigint;
export interface UserProfile {
    name: string;
}
export type TVId = Uint8Array;
export enum UserRole {
    admin = "admin",
    user = "user",
    guest = "guest"
}
export interface backendInterface {
    assignCallerUserRole(user: Principal, role: UserRole): Promise<void>;
    confirmPairing(tv: TVId, secureSessionKey: string): Promise<boolean>;
    getCallerUserProfile(): Promise<UserProfile | null>;
    getCallerUserRole(): Promise<UserRole>;
    getPairing(tvId: TVId): Promise<{
        owner?: Principal;
        secureSessionKey?: Uint8Array;
    }>;
    getUserProfile(user: Principal): Promise<UserProfile | null>;
    initiatePairing(tv: TVId, challenge: string): Promise<TVPairingRequest>;
    isCallerAdmin(): Promise<boolean>;
    isPaired(tvId: TVId): Promise<boolean>;
    saveCallerUserProfile(profile: UserProfile): Promise<void>;
}
