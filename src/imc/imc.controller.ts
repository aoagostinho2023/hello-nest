import { Body, Controller, Get, Post } from '@nestjs/common';
import { ImcService } from './imc.service';
import { ImcRequest, ImcResponse } from './imc.vo';

@Controller('imc')
export class ImcController {
  constructor(private readonly imcService: ImcService) {}

  @Get()
  getHello(): string {
    return this.imcService.getHello();
  }

  @Post('calcular')
  calculateImc(@Body() ImcRequest: ImcRequest): ImcResponse {
    const imc = this.imcService.calculateImc(ImcRequest);
    return imc;
  }
}
