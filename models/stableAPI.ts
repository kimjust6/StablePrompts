import { InferSchemaType, Model, Schema, model, models } from "mongoose";

const StableApiSchema = new Schema({
  url: {
    type: String,
    required: [true, "A url is required."],
  },
});

type StableApiType = InferSchemaType<typeof StableApiSchema>;

// use the StableAPI model, || or else create it using StableApiSchema
const StableAPI =
  (models.stableapi as Model<StableApiType>) ||
  model("stableapi", StableApiSchema);
export default StableAPI;
