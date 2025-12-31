import mongoose, { Model, Schema} from "mongoose";
import type { IPoll } from "../types/type.js";

const PollSchema: Schema<IPoll> = new Schema({
  question: { type: String, required: true },
  options: [
    { 
      name: { type: String, required: true }, 
      votes: { type: Number, default: 0 },
    }
  ]
},{ timestamps: true });

const Poll: Model<IPoll> = mongoose.model("Poll", PollSchema);
export default Poll;
