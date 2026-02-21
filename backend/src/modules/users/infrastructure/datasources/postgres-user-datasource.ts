import { UserDatasource } from "../../domain/datasources/user.datasource";
import { UserEntity } from "../../domain/entities/user.entity";
import { Pool } from "pg";
export class PostgresUserDatasource implements UserDatasource{
    constructor(
        private readonly pool: Pool,
    ){}

    async getAll(): Promise<UserEntity[]> {
        const users = await this.pool.query<UserEntity>('SELECT * FROM users');
        return users.rows
    }
}