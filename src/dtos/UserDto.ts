import { UserRole } from "@prisma/client"

export interface UserDto {
    name: string,
    email: string,
    phone: string
    password: string,
}