import { IsNumber, IsPositive } from 'class-validator';
import { Type } from 'class-transformer';

export class ImcRequest {
  @Type(() => Number)
  @IsNumber()
  @IsPositive()
  weight: number;

  @Type(() => Number)
  @IsNumber()
  @IsPositive()
  height: number;
}

export class ImcResponse {
  weight: number;
  height: number;
  imc: number;
}
