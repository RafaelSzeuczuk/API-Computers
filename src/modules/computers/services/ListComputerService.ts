import { AppDataSource } from "@shared/typeorm/data-source";
import Computer from "../typeorm/entities/Computer";

class ListComputerService {
  public async execute(): Promise<Computer[]> {
    const computersRepository = AppDataSource.getRepository(Computer);

    const computers = await computersRepository.find();

    return computers;
  }
}

export default ListComputerService;
