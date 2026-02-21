import { UserUseCases } from "../../application/use-cases";
import { Request, Response } from "express";

export class UserController{
    constructor(
        private readonly useCases: UserUseCases
    ){}

    getAll = async (req: Request, res: Response): Promise<void> => {
        const result = await this.useCases.getAll.execute();
        res.json(result);
    }
}