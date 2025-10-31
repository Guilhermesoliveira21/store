import { hash } from "bcrypt";
import { prisma } from "../config/db/prisma";
import { UserDto } from "../dtos/UserDto";
import { UserRole } from "@prisma/client";

class UserServices {

    async register(dto: UserDto) {

        try {

            const user = await prisma.user.findUnique({ where: { email: dto.email } });

            if (user) {
                throw new Error('Usuário ja existe!')
            }

            const passwordHash = await hash(dto.password, 6);

            const userCreate = await prisma.user.create({
                data: {
                    name: dto.name,
                    email: dto.email,
                    phone: dto.phone,
                    password: passwordHash,
                    role: UserRole.CLIENTE
                }
            })

            return userCreate

        } catch (error: unknown) {
            if (error instanceof Error) throw error;
            throw new Error("Erro desconhecido");
        }

    }

}

export const userServices = new UserServices();