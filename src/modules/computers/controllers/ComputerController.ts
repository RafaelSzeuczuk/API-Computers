import { Request, Response, NextFunction } from "express";
import CreateComputerService from "../services/CreateComputerService";
import ListComputerService from "../services/ListComputerService";
import ShowComputerService from "../services/ShowComputerService";
import UpdateComputerService from "../services/UpdateComputerService";
import DeleteComputerService from "../services/DeleteComputerService";

export default class ComputerController {
  public async index(req: Request, res: Response, next: NextFunction): Promise<Response | void> {
    const listComputers = new ListComputerService();
    const computers = await listComputers.execute();
    return res.json(computers);
  }

  public async show(req: Request, res: Response, next: NextFunction): Promise<Response | void> {
    const { id } = req.params;
    const showComputer = new ShowComputerService();
    const computer = await showComputer.execute({ id: id as string });
    return res.json(computer);
  }

  public async create(req: Request, res: Response, next: NextFunction): Promise<Response | void> {
    const { brand, processor, ram_gb, storage_gb, price } = req.body;
    const createComputer = new CreateComputerService();
    const computer = await createComputer.execute({
      brand,
      processor,
      ram_gb,
      storage_gb,
      price,
    });
    return res.status(201).json(computer);
  }

  public async update(req: Request, res: Response, next: NextFunction): Promise<Response | void> {
    const { id } = req.params;
    const { brand, processor, ram_gb, storage_gb, price } = req.body;
    const updateComputer = new UpdateComputerService();
    const computer = await updateComputer.execute({
      id: id as string,
      brand,
      processor,
      ram_gb,
      storage_gb,
      price,
    });
    return res.json(computer);
  }

  public async delete(req: Request, res: Response, next: NextFunction): Promise<Response | void> {
    const { id } = req.params;
    const deleteComputer = new DeleteComputerService();
    await deleteComputer.execute({ id: id as string });
    return res.status(204).json([]);
  }
}
