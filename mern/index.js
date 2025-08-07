const mongoose = require('mongoose');
const express = require('express');
const routes = require("./rutas/rutasUsuario");
const app = express();
const path = require('path'); 

const mongoURI = "mongodb+srv://2021073:Xiao2008@cluster0.1nx3vt8.mongodb.net/?retryWrites=true&w=majority&appName=Cluster0";
const options = { useNewUrlParser: true, useUnifiedTopology: true };

mongoose.connect(mongoURI, options)
  .then(() => console.log('✅ Conectado a MongoDB Atlas'))
  .catch(err => console.error('❌ Error de conexión:', err));

// Middleware JSON (debe ir antes que las rutas)
app.use(express.json());

// Servir archivos estáticos
//app.use(express.static(path.join(__dirname, 'public')));
app.get('/camiseta',verificatToken, (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'camiseta.html'));
    });

    app.get('/registro',verificatToken, (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'registro.html'));
    });

    app.get('/login',verificatToken, (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'login.html'));
    });
// Rutas API (una sola vez, después del JSON)
app.use("/api/usuarios", routes);

// Evitar error de favicon
app.get('/favicon.ico', (req, res) => res.status(204).end());

// Ruta raíz -> Redirige a la API
app.get("/", (req, res) => {
  res.redirect("/api/usuarios");
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`Servidor API escuchando en http://localhost:${PORT}`);
});