import type { Role } from "@prisma/client";

export const permissions = {
  staff: ["START_SESSION", "END_SESSION", "CREATE_BOOKING", "VIEW_AVAILABILITY"],
  manager: [
    "START_SESSION",
    "END_SESSION",
    "CREATE_BOOKING",
    "VIEW_AVAILABILITY",
    "MANAGE_BOOKINGS",
    "MANAGE_CUSTOMERS",
    "MANAGE_INVENTORY"
  ],
  superAdmin: [
    "START_SESSION",
    "END_SESSION",
    "CREATE_BOOKING",
    "VIEW_AVAILABILITY",
    "MANAGE_BOOKINGS",
    "MANAGE_CUSTOMERS",
    "MANAGE_INVENTORY",
    "MANAGE_STAFF",
    "MANAGE_PRICING",
    "MANAGE_PAYMENTS",
    "MANAGE_TOURNAMENTS",
    "VIEW_ANALYTICS",
    "SYSTEM_SETTINGS"
  ]
} as const;

export type Permission = (typeof permissions.superAdmin)[number];
const managerPermissions: readonly Permission[] = permissions.manager;
const staffPermissions: readonly Permission[] = permissions.staff;

export function can(role: Role | undefined, permission: Permission) {
  if (!role) return false;
  if (role === "SUPER_ADMIN") return permissions.superAdmin.includes(permission);
  if (role === "MANAGER") return managerPermissions.includes(permission);
  return staffPermissions.includes(permission);
}
