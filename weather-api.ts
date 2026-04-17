import { createApp } from "./app";

const port = 3004;
const app = createApp({ includeUsers: false, includeWeather: true });

app.listen(port, () => {
    console.log(`Weather API server is running at http://localhost:${port}`);
});
