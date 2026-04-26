import express from "express";
import { readAllUsers } from "./controllers/UserController";

import {
    createCalcado,
    readAllCalcados,
    updateCalcado,
    deleteCalcado,
    readCalcadosByTamanho,
    readCalcadosByMarca,
    readTotalPares
} from "./controllers/CalcadosController";

const routes = express.Router();

routes.get("/users", readAllUsers);

routes.post("/calcados", createCalcado);
routes.get("/calcados", readAllCalcados);
routes.patch("/calcados/:id", updateCalcado);
routes.delete("/calcados/:id", deleteCalcado);

// desafio extra
routes.get("/calcados/tamanho/:tamanho", readCalcadosByTamanho);
routes.get("/calcados/marca/:marca", readCalcadosByMarca);
routes.get("/calcados/total/pares", readTotalPares);

export default routes;