/**
 * ==========================================================
 * ForgePM Enterprise
 * Constants
 * ==========================================================
 */

const Roles = Object.freeze({

  ADMIN: "Admin",

  DIRECTOR: "Director",

  MANAGER: "Manager",

  DESIGN_SUPERVISOR: "Design Supervisor",

  DESIGN_LEAD: "Design Lead",

  DRAFTER: "Drafter"

});

const TicketStatus = Object.freeze({

  NEW: "New",

  ASSIGNED: "Assigned",

  ACCEPTED: "Accepted",

  WORKING: "Working",

  SUBMITTED: "Submitted",

  INTERNAL_REVIEW: "Internal Review",

  CLIENT_REVIEW: "Client Review",

  CLOSED: "Closed",

  REVISION: "Revision"

});

const UserStatus = Object.freeze({

  PENDING: "Pending",

  ACTIVE: "Active",

  SUSPENDED: "Suspended",

  ARCHIVED: "Archived"

});
