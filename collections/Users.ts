import type { CollectionConfig } from "payload";
import { isAuthenticated } from "@/lib/access";

export const Users: CollectionConfig = {
  slug: "users",
  admin: {
    group: "Admin",
    useAsTitle: "email",
  },
  auth: true,
  access: {
    read: isAuthenticated,
    create: isAuthenticated,
    update: isAuthenticated,
    delete: isAuthenticated,
  },
  fields: [],
};
