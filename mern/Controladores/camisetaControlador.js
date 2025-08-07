const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const Usuario = require("../modelos/camisetaEsquema");

// Obtener todos los usuarios
exports.obtenerCamisetas = async (req, res) => {
  // Supongamos que ya tenemos una lista de camisetas obtenida de la base de datos:
const camisetas = await Camiseta.find();  // Lista de camisetas desde la coleccion (ejemplo)

// Enriquecer cada camiseta con datos del usuario creador:
const camisetasConUsuario = await Promise.all(
  camisetas.map(async (c) => {
    try {
      // Buscar al usuario por ID (c.creador) y seleccionar solo nombre y correo
      const usuario = await Usuario.findById(c.creador).select('nombre correo');
      return {
        ...c.toObject(),        // Convertir el documento de Mongoose a objeto plano JS
        creador: usuario || null // Reemplazar el campo 'creador' con los datos del usuario (o null si no se encontró)
      };
    } catch (error) {
      // En caso de error al buscar usuario, devolvemos la camiseta con 'creador' null
      return {
        ...c.toObject(),
        creador: null
      };
    }
  })
);

  try {
    const camisetas = await Camiseta.find();
    res.json(camisetas);
  } catch (error) {
    res.status(500).json({ error: 'Error del servidor' });
  }
};

// Obtener un usuario por ID
exports.obtenerCamisetaxID = async (req, res) => {
  try {
    const camiseta = await Camiseta.findById(req.params.id);
    if (!usuario) {
      return res.status(404).json({ error: 'Camiseta no encontrada' });
    }
    res.json(usuario);
  } catch (error) {
    res.status(500).json({ error: 'Error del servidor' });
  }
};

// Crear un nuevo usuario
exports.crearCamiseta = async (req, res) => {
  try {
    const { nombre, email, clave } = req.body;
    if (!nombre || !email || !clave) {
      return res.status(400).json({ error: 'Todos los campos son obligatorios' });
    }

    // Hashear la contraseña
    const salt = await bcrypt.genSalt(10);
    const hash = await bcrypt.hash(clave, salt);

    // Guardar usuario
    const nuevaCamiseta = new Camiseta({ nombre, email, clave: hash });
    const camisetaGuardada = await nuevaCamiseta.save();
    res.status(201).json(camisetaGuardada);
  } catch (error) {
    console.error("Error al crear camiseta:", error);
    res.status(500).json({ error: 'Error al crear camiseta', detalle: error.message });
  }
};

// Actualizar un usuario existente
exports.modificarUsuario = async (req, res) => {
  try {
    const datosActualizados = req.body;
    const usuarioActualizado = await Usuario.findByIdAndUpdate(
      req.params.id,
      datosActualizados,
      { new: true }
    );
    if (!usuarioActualizado) {
      return res.status(404).json({ error: 'Usuario no encontrado' });
    }
    res.json(usuarioActualizado);
  } catch (error) {
    res.status(500).json({ error: 'Error al actualizar usuario' });
  }
};

// Eliminar un usuario
exports.eliminarCamiseta = async (req, res) => {
  try {
    const CamisetaEliminada = await Usuario.findByIdAndDelete(req.params.id);
    if (!usuarioEliminado) {
      return res.status(404).json({ error: 'Usuario no encontrado' });
    }
    res.json({ message: 'Usuario eliminado' });
  } catch (error) {
    res.status(500).json({ error: 'Error del servidor' });
  }
};

// Login de usuario
exports.login = async (req, res) => {
  try {
    const { email, clave } = req.body;

    // Buscar usuario
    const usuario = await Usuario.findOne({ email });
    if (!usuario) {
      return res.status(401).json({ error: 'Credenciales inválidas' });
    }

    // Verificar contraseña
    const passwordOk = await bcrypt.compare(clave, usuario.clave);
    if (!passwordOk) {
      return res.status(401).json({ error: 'Credenciales inválidas' });
    }

    // Generar token JWT
    const datosToken = { id: usuario._id };
    const secreto = 'SECRETO_SUPER_SEGUR0';
    const opciones = { expiresIn: '1h' };
    const token = jwt.sign(datosToken, secreto, opciones);

    res.json({ token });
  } catch (error) {
    res.status(500).json({ error: 'Error en el servidor' });
  }
};
