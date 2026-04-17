import { Request, Response, Router } from "express";
import {
    getWeatherData,
    isWeatherCached,
    listSupportedCities,
} from "../services/weatherService";

const router = Router();

router.get("/", (req: Request, res: Response) => {
    res.json({
        supportedCities: listSupportedCities(),
        usage: "GET /weather/{city}",
    });
});

router.get("/:city", async (req: Request, res: Response) => {
    try {
        const city = String(req.params.city).toLowerCase();
        const weatherData = await getWeatherData(city);

        res.json({
            success: true,
            data: weatherData,
            cached: isWeatherCached(city),
        });
    } catch (error) {
        if (error instanceof Error && error.message === "UNSUPPORTED_CITY") {
            return res.status(400).json({
                error: "Unsupported city.",
                supportedCities: listSupportedCities(),
            });
        }

        return res.status(500).json({
            error: "Failed to fetch weather data.",
        });
    }
});

export default router;
