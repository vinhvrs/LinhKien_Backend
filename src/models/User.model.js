const mongoose = require("mongoose");

const userSchema = new mongoose.Schema(
  {
    username: { type: String, required: true },
    email: { type: String, required: true, unique: true, lowercase: true },
    password: { type: String, required: true },
    role: { type: String, enum: ['admin', 'staff'], default: 'staff' },
    status: { type: String, enum: ['active', 'locked'], default: 'locked' }
  },
  { 
    collection: 'users',
    timestamps: true 
  }
);

userSchema.index({
  username: 'text',
  email: 'text',
  role: 'text',
  status: 'text'
});

module.exports = mongoose.model("User", userSchema);
