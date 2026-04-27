import { AppDataSource } from "@shared/typeorm/data-source";
import Computer from "../typeorm/entities/Computer";
import AppError from "@shared/errors/AppError";

interface IRequest {
  brand: string;
  processor: string;
  ram_gb: number;
  storage_gb: number;
  price: number;
}

class CreateComputerService {
  public async execute({
    brand,
    processor,
    ram_gb,
    storage_gb,
    price,
  }: IRequest): Promise<Computer> {
    const computersRepository = AppDataSource.getRepository(Computer);

    const computer = computersRepository.create({
      brand,
      processor,
      ram_gb,
      storage_gb,
      price,
    });

    await computersRepository.save(computer);

    return computer;
  }
}

export default CreateComputerService;
