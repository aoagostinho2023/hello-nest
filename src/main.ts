import { ValidationPipe } from '@nestjs/common';
import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);

  // ✅ Validação global e conversão automática de tipos
  app.useGlobalPipes(
    new ValidationPipe({
      whitelist: true, // remove campos não listados no DTO
      forbidNonWhitelisted: true, // lança erro se enviar campo extra
      transform: true, // converte tipos (ex: string -> number)
      transformOptions: { enableImplicitConversion: true },
    }),
  );

  await app.listen(3000);
  console.log('🚀 Application running at http://localhost:3000');
}
bootstrap();
