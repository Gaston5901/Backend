import mongoose from "mongoose";

const usuarioSchema = new mongoose.Schema({
  username: {
    type: String,
    required: true,
    unique: true
  },
  password: {
    type: String,
    required: true
  },
  rol: {
    type: String,
    required: true,
    enum: ["admin", "user"],
    default: "user"
  }
}, {
  timestamps: true
});

export default mongoose.model("Usuarios", usuarioSchema);