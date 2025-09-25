import { Router } from "express";
import { getAllGames, createGame } from "../controllers/gameControllers.js";
const router = Router();
router.get('/', getAllGames);
router.post('/game', createGame);
export default router;
//# sourceMappingURL=gameRoute.js.map