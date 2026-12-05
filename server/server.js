import { PORT } from "./src/config/env.js";
import app from "./src/app.js";

app.listen(PORT, () => {
    console.log(`Backend is running on port ${PORT}`);
});
