import Map "mo:core/Map";
import Text "mo:core/Text";
import Order "mo:core/Order";
import Array "mo:core/Array";
import Time "mo:core/Time";
import Runtime "mo:core/Runtime";
import MixinAuthorization "authorization/MixinAuthorization";
import AccessControl "authorization/access-control";

actor {
  let accessControlState = AccessControl.initState();
  include MixinAuthorization(accessControlState);

  type WaitlistEntry = {
    name : Text;
    email : Text;
    timestamp : Time.Time;
  };

  module WaitlistEntry {
    public func compareByTimestamp(a : WaitlistEntry, b : WaitlistEntry) : Order.Order {
      if (a.timestamp < b.timestamp) { return #less };
      if (a.timestamp > b.timestamp) { return #greater };
      #equal;
    };
  };

  let waitlist = Map.empty<Text, WaitlistEntry>();

  public shared ({ caller }) func addWaitlistEntry(name : Text, email : Text) : async () {
    if (waitlist.containsKey(email)) {
      Runtime.trap("This email is already on the waitlist");
    };

    let newEntry : WaitlistEntry = {
      name;
      email;
      timestamp = Time.now();
    };

    waitlist.add(email, newEntry);
  };

  public query ({ caller }) func getAllWaitlistEntries() : async [WaitlistEntry] {
    if (not AccessControl.isAdmin(accessControlState, caller)) {
      Runtime.trap("Permission denied. Admin access is required to view waitlist entries.");
    };
    waitlist.values().toArray().sort(WaitlistEntry.compareByTimestamp);
  };
};
