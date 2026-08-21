export interface Movie {
  id: number;
  title: string;
  year: number;
  rating: number;
  genre: string;
  image: string;
  overview?: string;
  backdrop?: string;
  mediaType?: string;
}