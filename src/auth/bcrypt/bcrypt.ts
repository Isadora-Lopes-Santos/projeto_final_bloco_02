import { Injectable } from "@nestjs/common";
import * as bcrypt from 'bcrypt';

@Injectable()
export class Bcrypt {
    async criptografarSenha(senha: string): Promise<string> {
        let saltos: number = 10;    // Determina o qual forte a criptografia será
        return await bcrypt.hash(senha, saltos)
    }
    async compararSenhas(senhaBanco: string, senhaDigitada: string): Promise<boolean> {
        return bcrypt.compareSync(senhaDigitada, senhaBanco)
    }

}