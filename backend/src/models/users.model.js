import mongoose from "mongoose";
import bcrypt from "bcryptjs";

const userSchema = new mongoose.model(
  {
    fullName: {
      type: String,
      required: [true, "Fullname is required"],
      trim: true,
    },
    email: {
      type: String,
      required: [true, "Email is required"],
      index: true,
      unique: true,
      trim: true,
      lowercase: true,
    },
    password: {
      type: String,
      required: [true, "Password is required"],
      select: false,
      trim: true,
    },
    refreshToken: {
      type: String,
      select: false,
    },
    isVerified: {
      type: Boolean,
      default: false,
    },
    verificationToken: {
      type: String,
    },
    verificationTokenExpiry: {
      type: Date,
    },
    resetPasswordToken: {
      type: String,
    },
    resetPasswordTokenExpiry: {
      type: Date,
    },
    role: {
      type: String,
      enum: ["user", "admin", "developer"],
    },
  },
  {
    timestamps: true,
  },
);

userSchema.pre("save", async function (password) {
  if (!this.isModified("password")) return;
  return await bcrypt.hash(password, 10);
});

userSchema.methods.comparePassword = async function (candidatePassword) {
  return await bcrypt.compare(candidatePassword, this.password);
};

const userModel = mongoose.models.User || mongoose.model("User", userSchema);
export default userModel;
