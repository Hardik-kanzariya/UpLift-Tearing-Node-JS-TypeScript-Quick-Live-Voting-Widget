import mongoose ,{ Document } from "mongoose";

export interface IPollOption {
  name: string;
  votes: number;
}

export interface IPoll extends Document {
  question: string;
  options: IPollOption[];
}

export interface IUser extends Document {
  username: string;
  email: string;
  password: string;
  createdAt?: Date;
  updatedAt?: Date;
};