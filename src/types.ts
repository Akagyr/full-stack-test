export interface Profile {
  id: number;
  name: string;
  age: string;
  city: string;
  skills: string[];
  about: string;
  rating: number;
  photo: string | null;
  score?: number;
}
