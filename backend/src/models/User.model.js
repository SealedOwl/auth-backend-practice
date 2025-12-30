import mongoose, { Schema } from "mongoose";

const userSchema = new Schema(
	{
		username: {
			type: String,
			required: true,
			trim: true,
			unique: true,
			lowercase: true,
			minlength: 4,
			maxlength: 32,
		},

		email: {
			type: String,
			required: true,
			trim: true,
			unique: true,
			lowercase: true,
		},

		password: {
			type: String,
			required: true,
			minlength: 6,
		},
	},
	{
		timestamps: true,
	}
);

export const User = mongoose.model("User", userSchema);
