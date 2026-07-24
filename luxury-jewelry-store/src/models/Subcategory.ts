import mongoose, { Schema } from "mongoose";

const SubcategorySchema = new Schema(
  {
    name: { type: String, required: true, trim: true },
    slug: { type: String, required: true, trim: true },
    categoryId: { type: Schema.Types.ObjectId, ref: "Category", required: true },
  },
  {
    timestamps: { createdAt: true, updatedAt: false },
  },
);

SubcategorySchema.index({ categoryId: 1, slug: 1 }, { unique: true });

export const SubcategoryModel =
  mongoose.models.Subcategory || mongoose.model("Subcategory", SubcategorySchema);