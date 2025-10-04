export interface Session {
  id: number;
  email: string;
  name: string;
  token: string;
  role: UserRole
}

export interface AuthInitialState {
  session: Session | null;
}

export enum UserRole {
  AGENT = 'agent',
  AGENCY = 'agency',
  BUILDER = 'builder',
}
