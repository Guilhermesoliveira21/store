import { Request, Response } from "express";
import { StatusCode } from "../utils/statusCodes";
import { userServices } from "../services/UserServices";


export class UserControllers {

    static async registerUser(request: Request, response: Response): Promise<Response> {

        const { name, email, phone, password } = request.body;

        try {

            const userResponse = await userServices.register({ name, email, phone, password })
            
            return response.status(StatusCode.CREATED).send({
                message: 'Usuario registrado com sucesso!',
                success: true,
                data: userResponse
            })
            
        } catch (error: any) {
            return response.status(StatusCode.BAD_REQUEST).send({
                message: error.message,
                success: false,
            })
        }

    }

}