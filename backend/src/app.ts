import express, {type Application, type Request, type Response} from 'express';
import cors from 'cors';
import "dotenv/config";



const app:Application = express();

app.use(express.json());
app.use(cors());
// Enable CORS for all routes
import gameRoutes from './routes/gameRoute.js';
//here we will declare the routes paths
app.get('/',(req:Request, res:Response)=>{
    res.send('Hello World');
    })

app.use("/api/games", gameRoutes);


export default app;