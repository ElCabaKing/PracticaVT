import { Pool } from "pg";

import { PostgresUserDatasource } from "./infrastructure/datasources/postgres-user-datasource";
import { UserRepositoryImp } from "./infrastructure/repositories/user.repositoryImp";


import { GetAllUserUseCase } from "./application/use-cases/get-all-users.use-case"; 


import { UserController } from "./presentation/controllers/user.controller";
import { userRoutes } from "./presentation/routes/user.route";


    export const createUserModule = (pool: Pool) => {
        const datasource = new PostgresUserDatasource(pool);
        const repository = new UserRepositoryImp(datasource);
        const useCases = {
            getAll: new GetAllUserUseCase(repository)
        }
        const userController = new UserController(useCases);

        
        return userRoutes(userController);
    }