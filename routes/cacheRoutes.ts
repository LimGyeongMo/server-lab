import { Request, Response, Router } from "express";
import { clearWeatherCache, getCacheStatus } from "../services/weatherService";

const router = Router();

router.get("/", (req: Request, res: Response) => {
    const cacheItems = getCacheStatus();

    res.json({
        cacheSize: cacheItems.length,
        cacheItems,
    });
});

router.delete("/", (req: Request, res: Response) => {
    clearWeatherCache();
    res.json({ message: "Weather cache cleared." });
});

export default router;
