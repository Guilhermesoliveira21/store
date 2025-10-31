import { User } from '@prisma/client'; // opcional, se quiser usar tipos do Prisma

declare namespace Express {
    export interface Request {
        user_auth?: {
            id: string;
            email: string;
            rule: 'ADMIN' | 'CLIENT' | 'PROFESSIONAL';
        };
    }
}