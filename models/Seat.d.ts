import type { ITheatreResponse } from "~/models/Theatre";
import type { IUserResponse } from "~/models/User";

export interface ISeatResponse {
  id: string;
  theatre_id: string;
  theatre: ITheatreResponse;
  row: number;
  number: number;
  status: "available" | "holded" | "booked";
  is_holded: boolean;
  is_booked: boolean;
  created_at: Date;
  updated_at: Date;
  booked_by_id?: string;
  holded_by_id?: string;
  holded_expire?: Date;
  booked_by?: IUserResponse;
}
