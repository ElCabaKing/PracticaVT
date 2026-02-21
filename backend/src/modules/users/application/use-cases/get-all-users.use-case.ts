import { UserRepository } from "../../domain/repositories/user.repository";

export class GetAllUserUseCase {
    constructor(
        private readonly userRepository: UserRepository,
    ){}

    execute(){
        return this.userRepository.getAll();
    }
}