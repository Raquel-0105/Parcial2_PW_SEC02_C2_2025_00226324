import express from 'express';
import cuentasRoutes from './routes/cuentas_routes.js';

const app = express(); 
const PORT = 3130;

app.use(express.json());

app.use('/cuentas', cuentasRoutes); 

app.listen(PORT, () => {
  console.log(`Servidor backend corriendo en http://localhost:${PORT}`);
});
