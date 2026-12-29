import { app } from "./app.ts";

const host = "127.0.0.1";
const port = 3000;

app.listen(port, host, (error) => {
    if (error) {
        throw error;
    }

    console.log(`Listening on http://${host}:${port}`);
});