import express, { Express, Request, Response } from "express";
import cacheRoutes from "./routes/cacheRoutes";
import userRoutes from "./routes/userRoutes";
import weatherRoutes from "./routes/weatherRoutes";

interface CreateAppOptions {
    includeUsers?: boolean;
    includeWeather?: boolean;
}

export function createApp(options: CreateAppOptions = {}): Express {
    const { includeUsers = true, includeWeather = true } = options;
    const app = express();

    app.use(express.json());

    app.get("/", (req: Request, res: Response) => {
        res.json({
            message: "Node.js study server",
            endpoints: {
                api: "GET /api",
                users: includeUsers ? "/users" : "disabled",
                weather: includeWeather ? "/weather and /cache" : "disabled",
            },
        });
    });

    app.get("/api", (req: Request, res: Response) => {
        res.json({ message: "API server is running." });
    });

    if (includeUsers) {
        app.use("/users", userRoutes);
    }

    if (includeWeather) {
        app.use("/weather", weatherRoutes);
        app.use("/cache", cacheRoutes);
    }

    return app;
}
