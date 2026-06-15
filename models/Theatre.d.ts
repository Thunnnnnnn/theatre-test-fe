import { IMovieResponse } from "./Movie";

export interface ITheatreResponse {
  id: string;
  theatre_name: string;
  rows: number;
  seats_per_row: number;
  total_seats: number;
  available_seats: number;
  movie_id: string;
  movie: IMovieResponse;
  created_at: Date;
  updated_at: Date;
}
