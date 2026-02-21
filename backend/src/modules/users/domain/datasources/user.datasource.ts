import { UserEntity } from "../entities/user.entity";

export abstract class UserDatasource{
    abstract getAll(): Promise<UserEntity[]>; 
}