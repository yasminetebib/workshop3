export interface Suggestion {
  id: number;
  title: string;
  description: string;
  category: string;
  date: Date;
  status: string;
  nbLikes: number; // ajouté si pas déjà présent
}
