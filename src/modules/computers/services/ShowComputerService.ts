import { AppDataSource } from "@shared/typeorm/data-source";
import Computer from "../typeorm/entities/Computer";
import AppError from "@shared/errors/AppError";

interface IRequest {
  id: string;
}

class ShowComputerService {
  public async execute({ id }: IRequest): Promise<Computer> {
    const computersRepository = AppDataSource.getRepository(Computer);

    const computer = await computersRepository.findOneBy({ id });

    if (!computer) {
      throw new AppError("Computer not found.");
    }

    return computer;
  }
}

export default ShowComputerService;
