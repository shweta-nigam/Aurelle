import express, {} from "express";
import cors from "cors";
import { authHandler } from "./modules/auth/auth.routes";
import jewelleryRoutes from "./modules/jewellery/jewellery.routes";
import orderRoutes from "./modules/orders/order.routes";
const createServer = () => {
    const app = express();
    app.use(cors({
        origin: process.env.CLIENT_URL || "http://localhost:5173",
        credentials: true,
    }));
    // Better Auth handler - must be mounted before express.json()
    app.all("/api/auth/{*any}", authHandler);
    app.use(express.json());
    app.get("/", (_req, res) => {
        res.send("Aurelle Jewellery API is running");
    });
    app.get("/api/v1/health", (_req, res) => {
        res.status(200).json({
            success: true,
            message: "Aurelle Jewellery E-Commerce API is healthy",
        });
    });
    app.use("/api/v1/jewellery", jewelleryRoutes);
    app.use("/api/v1/orders", orderRoutes);
    return app;
};
export default createServer;
//# sourceMappingURL=app.js.map