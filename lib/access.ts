import type { Access } from "payload";

export const isAuthenticated: Access = ({ req: { user } }) => Boolean(user);

export const publicRead: Access = () => true;

export const publishedOrAuthenticated: Access = ({ req: { user } }) => {
  if (user) return true;
  return { _status: { equals: "published" } };
};
