export type JobRole = 'tech' | 'id' | 'gd' | 'qa';

export interface User {
  id: number;
  username: string;
  email: string;
  jobRole: JobRole;
}

export type UserPayload = Omit<User, 'id'>;
