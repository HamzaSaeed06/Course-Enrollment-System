import app from "./src/app.js";
import configs from "./src/config/config.js";
import connectDB from "./src/config/db.js";


connectDB();

// app.listen(configs.PORT, () =>{
//     console.log(`server is running on port ${configs.PORT}`);
// });

export default app;