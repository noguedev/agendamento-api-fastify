export type Role = {
  role: "ADMINISTRATOR" | "EMPLOYEE";
};

export type User = {
  email: string;
  id: string;
  name: string;
  passwordHash: string;
  role: Role;
  isActive: boolean;
  createdAt: Date;
  updatedAt: Date;
};
