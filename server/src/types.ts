export type Profile = {
  id: number;
  name: string;
  city: string;
  skills: string[];
  about: string;
  rating: number;
  photo: string | null;
  score?: number;
}
