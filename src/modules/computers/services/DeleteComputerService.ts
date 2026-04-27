import { AppDataSource } from "@shared/typeorm/data-source";
import Computer from "../typeorm/entities/Computer";
import AppError from "@shared/errors/AppError";

interface IRequest {
  id: string;
}

class DeleteComputerService {
  public async execute({ id }: IRequest): Promise<void> {
    const computersRepository = AppDataSource.getRepository(Computer);

    const computer = await computersRepository.findOneBy({ id });

    if (!computer) {
      throw new AppError("Computer not found.");
    }

    await computersRepository.remove(computer);
  }
}

export default DeleteComputerService;
