"use client";

import React, { createContext, useContext, useState } from "react";

export type Role = "Sales Specialist" | "Team Lead" | "Manager" | "Admin";

interface UserProfile {
  name: string;
  email: string;
}

interface RoleContextProps {
  user: UserProfile;
  currentRole: Role; // Keeping variable name backward compatible for existing UI
  authorizedWorkspaces: Role[];
  setRole: (role: Role) => void;
}

const RoleContext = createContext<RoleContextProps | undefined>(undefined);

export function RoleProvider({ children }: { children: React.ReactNode }) {
  // Mock full permissions for the prototype
  const [user] = useState<UserProfile>({ name: "Esther Babatunde", email: "esther@onbeex.com" });
  
  // Default to null or the lowest scope, but the workspace selector sets it.
  const [currentRole, setCurrentRole] = useState<Role>("Sales Specialist");
  
  const [authorizedWorkspaces] = useState<Role[]>(["Sales Specialist", "Team Lead", "Manager", "Admin"]);

  return (
    <RoleContext.Provider value={{ user, currentRole, authorizedWorkspaces, setRole: setCurrentRole }}>
      {children}
    </RoleContext.Provider>
  );
}

export function useRole() {
  const context = useContext(RoleContext);
  if (context === undefined) {
    throw new Error("useRole must be used within a RoleProvider");
  }
  return context;
}
