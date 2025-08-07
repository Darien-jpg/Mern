const express = require("express");
const router = express.Router();
const usuarioController = require("../Controladores/camisetaControlador");

router.get("/", camisetaController.obtenerUsuario);          // Obtener todos
router.post("/login", camisetaController.login);             // Login (antes de las rutas dinámicas)
router.post("/", camisetaController.crearUsuario);           // Crear
router.put("/:id", camisetaController.modificarUsuario);     // Actualizar
router.delete("/:id", camisetaController.eliminarUsuario);   // Eliminar
router.get("/:id", camisetaController.obtenerUsuarioxID);    // Obtener uno por ID

module.exports = router;
