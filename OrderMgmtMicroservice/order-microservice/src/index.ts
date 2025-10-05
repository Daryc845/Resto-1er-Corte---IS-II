import express from "express";
import cors from "cors";
import bodyParser from "body-parser";
import { connectDB } from "./db";
import orderRoutes from "./routes/orderRoutes";
import { eurekaClient } from "./eureka";

// const corsOptions = {
//     origin: 'http://localhost:8080', // <-- ¡ÚNICO ORIGEN VÁLIDO!
//     methods: ['GET', 'POST', 'PUT', 'DELETE'] // Asegúrate de incluir los métodos que usas (POST, PUT)
// };

const app = express();
// app.use(cors(corsOptions));
app.use(bodyParser.json());

// Rutas
app.use("/order", orderRoutes);

// Conexión DB
connectDB();

// Servidor
const PORT = 3002; 
app.listen(PORT, () => {
  console.log(`🚀 Order Microservice corriendo en http://localhost:${PORT}`);

  // Registrar en Eureka
  eurekaClient.start((error) => {
    if (error) {
      console.error("❌ Error al registrar en Eureka:", error);
    } else {
      console.log("✅ Order Microservice registrado en Eureka");
    }
  });
});
