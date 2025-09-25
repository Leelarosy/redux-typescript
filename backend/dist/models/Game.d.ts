export interface Game {
    name: string;
    address: string;
    numberofPeople: number;
    date: Date;
    time: string;
    fieldNumber: number;
}
declare const _default: import("mongoose").Model<Game, {}, {}, {}, import("mongoose").Document<unknown, {}, Game, {}, {}> & Game & {
    _id: import("mongoose").Types.ObjectId;
} & {
    __v: number;
}, any>;
export default _default;
//# sourceMappingURL=Game.d.ts.map