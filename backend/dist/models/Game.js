import { Schema, model } from "mongoose";
const GameSchema = new Schema({
    name: { type: String, required: true },
    address: { type: String, required: true },
    numberofPeople: { type: Number, required: true },
    date: { type: Date, required: true },
    time: { type: String, required: true },
    fieldNumber: { type: Number, required: true }
});
export default model('Game', GameSchema);
//# sourceMappingURL=Game.js.map