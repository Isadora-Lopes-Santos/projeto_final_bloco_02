import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { ValidationPipe } from '@nestjs/common';

async function bootstrap() {
  const app = await NestFactory.create(AppModule)

  process.env.TZ = '-03:00'

  // Aplicando 
  app.useGlobalPipes(new ValidationPipe())

  // Habilitando o CORS do projeto (segurança)
  app.enableCors()

  // process.env.PORT ?? -> ESSENCIAL para proteção da porta
  await app.listen(process.env.PORT ?? 4000)

}
bootstrap();
