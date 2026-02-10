import Nat "mo:core/Nat";
import Map "mo:core/Map";
import Text "mo:core/Text";
import Array "mo:core/Array";
import Time "mo:core/Time";
import Runtime "mo:core/Runtime";
import Iter "mo:core/Iter";
import Blob "mo:core/Blob";
import Principal "mo:core/Principal";
import MixinAuthorization "authorization/MixinAuthorization";
import AccessControl "authorization/access-control";

actor {
  let accessControlState = AccessControl.initState();
  include MixinAuthorization(accessControlState);

  public type TVId = Blob;
  public type TVPairingRequest = {
    secureSessionKey : Text;
    tv : TVId;
    nonce : Text;
    timestamp : Time.Time;
    initiator : Principal;
  };

  public type TVPairing = {
    sessionKey : Blob;
    tv : TVId;
    owner : Principal;
    nonce : Text;
    created : Time.Time;
  };

  public type UserProfile = {
    name : Text;
  };

  let ongoingPairings = Map.empty<TVId, TVPairingRequest>();
  let completedPairings = Map.empty<Principal, TVPairing>();
  let userProfiles = Map.empty<Principal, UserProfile>();

  // User profile management functions
  public query ({ caller }) func getCallerUserProfile() : async ?UserProfile {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can access profiles");
    };
    userProfiles.get(caller);
  };

  public query ({ caller }) func getUserProfile(user : Principal) : async ?UserProfile {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can access profiles");
    };
    if (caller != user and not AccessControl.isAdmin(accessControlState, caller)) {
      Runtime.trap("Unauthorized: Can only view your own profile");
    };
    userProfiles.get(user);
  };

  public shared ({ caller }) func saveCallerUserProfile(profile : UserProfile) : async () {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can save profiles");
    };
    userProfiles.add(caller, profile);
  };

  // TV pairing functions
  public shared ({ caller }) func initiatePairing(tv : TVId, challenge : Text) : async TVPairingRequest {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can initiate pairing");
    };

    let pairing = {
      secureSessionKey = generateSessionKey();
      tv;
      nonce = challenge;
      timestamp = Time.now();
      initiator = caller;
    };

    ongoingPairings.add(tv, pairing);
    pairing;
  };

  public shared ({ caller }) func confirmPairing(tv : TVId, secureSessionKey : Text) : async Bool {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can confirm pairing");
    };

    switch (ongoingPairings.get(tv)) {
      case (null) { Runtime.trap("No ongoing pairing for TV") };
      case (?existingPairing) {
        // Verify the caller is the one who initiated the pairing
        if (existingPairing.initiator != caller) {
          Runtime.trap("Unauthorized: Only the pairing initiator can confirm");
        };

        if (existingPairing.secureSessionKey != secureSessionKey) {
          Runtime.trap("Secure session key mismatch");
        };

        let completedPairing = {
          sessionKey = convertToBlob(secureSessionKey);
          tv;
          owner = caller;
          nonce = existingPairing.nonce;
          created = Time.now();
        };

        completedPairings.add(caller, completedPairing);
        ongoingPairings.remove(tv);
        true;
      };
    };
  };

  public query ({ caller }) func isPaired(tvId : TVId) : async Bool {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can check pairing status");
    };

    // Check if the caller owns a pairing for this TV
    switch (completedPairings.get(caller)) {
      case (null) { false };
      case (?pairing) { pairing.tv == tvId };
    };
  };

  public query ({ caller }) func getPairing(tvId : TVId) : async {
    secureSessionKey : ?Blob;
    owner : ?Principal;
  } {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can get pairing information");
    };

    // Users can only get their own pairings, admins can get any
    let isAdmin = AccessControl.isAdmin(accessControlState, caller);

    switch (completedPairings.get(caller)) {
      case (null) {
        if (isAdmin) {
          // Admin can search all pairings
          let pairingOpt = completedPairings.keys().toArray().find(
            func(key : Principal) : Bool {
              switch (completedPairings.get(key)) {
                case (null) { false };
                case (?p) { p.tv == tvId };
              };
            }
          );

          switch (pairingOpt) {
            case (null) {
              {
                secureSessionKey = null;
                owner = null;
              };
            };
            case (?key) {
              switch (completedPairings.get(key)) {
                case (null) {
                  {
                    secureSessionKey = null;
                    owner = null;
                  };
                };
                case (?pairing) {
                  {
                    secureSessionKey = ?pairing.sessionKey;
                    owner = ?pairing.owner;
                  };
                };
              };
            };
          };
        } else {
          {
            secureSessionKey = null;
            owner = null;
          };
        };
      };
      case (?pairing) {
        if (pairing.tv == tvId) {
          {
            secureSessionKey = ?pairing.sessionKey;
            owner = ?pairing.owner;
          };
        } else {
          {
            secureSessionKey = null;
            owner = null;
          };
        };
      };
    };
  };

  func convertToBlob(secureSessionKey : Text) : Blob {
    // Should be 32 characters by definition
    // Convert Text to Nat8 array
    let chars = secureSessionKey.chars();
    let charArray = chars.toArray();
    
    let bytes = Array.tabulate(
      32,
      func(i : Nat) : Nat8 {
        if (i < charArray.size()) {
          Nat8.fromNat(Nat32.toNat(Char.toNat32(charArray[i])) % 256);
        } else {
          0;
        };
      }
    );

    Blob.fromArray(bytes);
  };

  func generateSessionKey() : Text {
    let now = Time.now();
    let key = "stableKey_xyzAbC98Xy_Alg5h9281".concat(Int.toText(now));
    key;
  };
};
