# Specification

## Summary
**Goal:** Add TV device discovery, pairing (KeyDiscovery), and a basic remote-control UI via a cross-platform connection interface, with paired-device metadata persisted for reconnection.

**Planned changes:**
- Add a **Device Discovery** screen that starts scanning via an explicit user action, lists discovered TVs (name, stable identifier, status), supports selecting a target TV, and provides manual add when scanning is unavailable.
- Implement a **KeyDiscovery pairing flow** for the selected TV with clear progress states; store non-sensitive paired-device metadata in the backend canister and load it on app start; allow unpairing/removal.
- Define a **TypeScript cross-platform connection interface** module (`crossplatformcode`) with methods for discover, pair/keyDiscovery, connect, disconnect, and sendCommand; wire in at least one concrete adapter plus a deterministic mock/stub adapter for unsupported environments.
- Add a **Remote Control** screen that sends standard commands (Up/Down/Left/Right/OK/Back/Volume+/Volume-/Mute/Home) through `sendCommand`, gated by selected TV with clear error states when not paired/connected.
- Apply a **coherent, distinctive visual theme** (non-blue/purple default) consistently across discovery, pairing, and remote screens using Tailwind styling and composition (without modifying immutable UI component sources).

**User-visible outcome:** Users can discover or manually add TVs, select a target, run a pairing workflow that is remembered across reloads, reconnect/unpair as needed, and use a themed remote-control screen to send common commands (with clear status/error feedback).
