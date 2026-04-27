import { Router } from "express";
import ComputerController from "../controllers/ComputerController";
import { celebrate, Joi, Segments } from "celebrate";

const computersRouter = Router();
const computerController = new ComputerController();

computersRouter.get("/", async (req, res, next) => {
  try {
    await computerController.index(req, res, next);
  } catch (err) {
    next(err);
  }
});

computersRouter.get(
  "/:id",
  celebrate({
    [Segments.PARAMS]: {
      id: Joi.string().uuid().required(),
    },
  }),
  async (req, res, next) => {
    try {
      await computerController.show(req, res, next);
    } catch (err) {
      next(err);
    }
  }
);

computersRouter.post(
  "/",
  celebrate({
    [Segments.BODY]: {
      brand: Joi.string().required(),
      processor: Joi.string().required(),
      ram_gb: Joi.number().integer().min(1).required(),
      storage_gb: Joi.number().integer().min(1).required(),
      price: Joi.number().precision(2).min(0).required(),
    },
  }),
  async (req, res, next) => {
    try {
      await computerController.create(req, res, next);
    } catch (err) {
      next(err);
    }
  }
);

computersRouter.put(
  "/:id",
  celebrate({
    [Segments.PARAMS]: {
      id: Joi.string().uuid().required(),
    },
    [Segments.BODY]: {
      brand: Joi.string().required(),
      processor: Joi.string().required(),
      ram_gb: Joi.number().integer().min(1).required(),
      storage_gb: Joi.number().integer().min(1).required(),
      price: Joi.number().precision(2).min(0).required(),
    },
  }),
  async (req, res, next) => {
    try {
      await computerController.update(req, res, next);
    } catch (err) {
      next(err);
    }
  }
);

computersRouter.delete(
  "/:id",
  celebrate({
    [Segments.PARAMS]: {
      id: Joi.string().uuid().required(),
    },
  }),
  async (req, res, next) => {
    try {
      await computerController.delete(req, res, next);
    } catch (err) {
      next(err);
    }
  }
);

export default computersRouter;
