import {} from "express";
import Game from "../models/Game.js";
export const getAllGames = async (req, res) => {
    const games = await Game.find();
    try {
        return res.status(200).json(games);
    }
    catch (error) {
        return res.status(500).json({ message: 'Error fetching games', error });
    }
};
export const createGame = async (req, res) => {
    const gameToCreate = await Game.create(req.body);
    try {
        return res.status(201).json(gameToCreate);
    }
    catch (error) {
        return res.status(500).json({ message: 'Error creating game', error });
    }
};
//# sourceMappingURL=gameControllers.js.map