import express from "express";
import { createUserModule } from "./modules/users/user.module";
import { pool } from './config/database'
const app = express();
const port = 3000;
app.use(express.json());

app.use('/user', createUserModule(pool));

app.get('/', (req, res) => res.send('Hello World!'));

app.listen(port, () => {
  console.log(`Example app listening on port ${port}`)
})