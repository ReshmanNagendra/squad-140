export interface StudentCard {
  id: string;
  ownerId: string;
  name: string;
  github: string;
  linkedin: string;
  portfolio?: string;
  email?: string;
  createdAt: number;
}

export interface User {
  uid: string;
  displayName: string | null;
  email: string | null;
  photoURL: string | null;
}
