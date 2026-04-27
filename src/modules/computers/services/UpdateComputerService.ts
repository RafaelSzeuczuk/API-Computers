import { AppDataSource } from "@shared/typeorm/data-source";
import Computer from "../typeorm/entities/Computer";
import AppError from "@shared/errors/AppError";

interface IRequest {
  id: string;
  brand: string;
  processor: string;
  ram_gb: number;
  storage_gb: number;
  price: number;
}

class UpdateComputerService {
  public async execute({
    id,
    brand,
    processor,
    ram_gb,
    storage_gb,
    price,
  }: IRequest): Promise<Computer> {
    const computersRepository = AppDataSource.getRepository(Computer);

    const computer = await computersRepository.findOneBy({ id });

    if (!computer) {
      throw new AppError("Computer not found.");
    }

    computer.brand = brand;
    computer.processor = processor;
    computer.ram_gb = ram_gb;
    computer.storage_gb = storage_gb;
    computer.price = price;

    await computersRepository.save(computer);

    return computer;
  }
}

export default UpdateComputerService;
