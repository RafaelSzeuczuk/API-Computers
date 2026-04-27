import { Router } from "express";
import computersRouter from "@modules/computers/routes/computers.routes";

const routes = Router();

routes.use("/computers", computersRouter);

routes.get("/", (req, res) => {
  return res.json({ message: "Hello Dev!" });
});

export default routes;
