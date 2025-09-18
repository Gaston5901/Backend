
import UsuariosModel from "../models/usuariosSchema";
import bcrypt from "bcrypt";

export const obtenerUsuarios = async (req, res) => {
  try {
    const usuarios = await UsuariosModel.find();
    res.json(usuarios);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: error.message });
  }
}

export const crearUsuario = async (req, res) => {
  try {
    const { username, password, rol } = req.body;
    // Verificar si el usuario ya existe
    const usuarioExistente = await UsuariosModel.findOne({ username });
    if (usuarioExistente) {
      return res.status(400).json({ mensaje: "El nombre de usuario ya está en uso" });
    }
    // Encriptar la contraseña
    const salt = await bcrypt.genSalt(10);
    const passwordEncriptada = await bcrypt.hash(password, salt);
    const nuevoUsuario = new UsuariosModel({ username, password: passwordEncriptada, rol });
    await nuevoUsuario.save();
    res.status(201).json(nuevoUsuario);
  } catch (error) {
    console.error(error);
    res.status(500).json({ mensaje: "Error al crear el usuario" });
  }
}

export const actualizarUsuario = async (req, res) => {
  try {
    const { id } = req.params;
    const usuario = await UsuariosModel.findByIdAndUpdate(id, req.body, { new: true });
    if (!usuario) return res.status(404).json({ message: "Usuario no encontrado" });
    res.json(usuario);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: error.message });
  }
}

export const eliminarUsuario = async (req, res) => {
  try {
    const { id } = req.params;
    const usuario = await UsuariosModel.findByIdAndDelete(id);
    if (!usuario) return res.status(404).json({ message: "Usuario no encontrado" });
    res.json({ message: "Usuario eliminado" });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: error.message });
  }
}

export const obtenerUsuario = async (req, res) => {
  try {
    const { id } = req.params;
    const usuario = await UsuariosModel.findById(id);
    if (!usuario) return res.status(404).json({ message: "Usuario no encontrado" });
    res.json(usuario);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: error.message });
  }
}

export const login = async (req, res) => {
  try {
    const { username, password } = req.body;
    const usuario = await UsuariosModel.findOne({ username });
    if (!usuario) return res.status(404).json({ message: "Usuario no encontrado" });
    const passwordValida = await bcrypt.compare(password, usuario.password);
    if (!passwordValida) return res.status(401).json({ message: "Contraseña incorrecta" });
    res.json({ message: "Login exitoso", usuario });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: error.message });
  }
}