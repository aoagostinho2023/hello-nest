import { Injectable } from '@nestjs/common';
import { ImcRequest, ImcResponse } from './imc.vo';

@Injectable()
export class ImcService {
  getHello(): string {
    return 'Hello, IMC Service!';
  }

  calculateImc(req: ImcRequest): ImcResponse {
    if (req.height <= 0) {
      throw new Error('Height must be greater than zero');
    }
    const imc = req.weight / (req.height * req.height);
    return { weight: req.weight, height: req.height, imc };
  }
}
