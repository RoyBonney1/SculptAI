import mongoose from "mongoose";
const { Schema } = mongoose;

const UserSchema = new Schema({
  name: { type: String, required: true },
  clerkId: { type: String, required: true },
});

export default mongoose.models.user || mongoose.model("user", UserSchema);
