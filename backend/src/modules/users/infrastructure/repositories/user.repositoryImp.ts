import { UserDatasource } from "../../domain/datasources/user.datasource";
import { UserRepository } from "../../domain/repositories/user.repository";
import { UserEntity } from "../../domain/entities/user.entity";

export class UserRepositoryImp implements UserRepository{
    constructor(
        private readonly userDatasource: UserDatasource,
    ){}

    async getAll(): Promise<UserEntity[]> {
        const users = await this.userDatasource.getAll();
        return users;
    }
}