import { InferSchemaType, Model, Schema, model, models } from "mongoose";

const UserSchema = new Schema({
  id: {
    type: String,
  },
  email: {
    type: String,
    unique: [true, "That email is already in use."],
    required: [true, "An email address is required."],
  },
  fName: {
    type: String,
    required: [true, "A first name is required."],
  },
  lName: {
    type: String,
    required: [true, "A last name is required."],
  },
  image: {
    type: String,
  },
});

type UserType = InferSchemaType<typeof UserSchema>;

// check if models.User exists, || if not create model User with UserSchema
const User = (models.user2 as Model<UserType>) || model("user2", UserSchema);
export default User;
