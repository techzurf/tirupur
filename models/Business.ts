import mongoose, { Schema } from "mongoose";

const businessSchema = new Schema(
  {
    name: { type: String, required: true },
    category: { type: String, required: true },
    phone: { type: String, required: true },
    location: { type: String, required: true },
    description: { type: String, required: true },
  },
  { timestamps: true }
);

export default mongoose.models.Business || mongoose.model("Business", businessSchema);
