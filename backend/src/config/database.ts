import { Pool } from 'pg';

export const pool = new Pool({
    user: 'postgres',
    password: 'drhause12',
    host: 'localhost',
    port: 5432,
    database: 'basepapracticar',
})

