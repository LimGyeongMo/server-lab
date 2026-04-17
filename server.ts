import { createApp } from "./app";
import { connectDatabase } from "./config/database";

const port = 9999;
const app = createApp();

async function startServer() {
    try {
        await connectDatabase();
        console.log("Database connected.");

        app.listen(port, () => {
            console.log(`Server is running at http://localhost:${port}`);
        });
    } catch (error) {
        console.error("Failed to start server:", error);
        process.exit(1);
    }
}

startServer();
