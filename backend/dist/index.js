import mongoose from "mongoose";
import app from "./app.js";
const PORT = process.env.PORT;
const startServer = async () => {
    try {
        await mongoose.connect(process.env.MONGO_URL);
        console.log('Connected to MongoDB');
        app.listen(PORT, () => {
            console.log(`Server is running on port ${PORT}`);
        });
    }
    catch (error) {
        console.log('Error starting the server:', error);
    }
};
startServer();
//# sourceMappingURL=index.js.map