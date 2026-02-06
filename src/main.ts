import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { ValidationPipe } from '@nestjs/common';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);

  app.useGlobalPipes(
    new ValidationPipe({
      whitelist: true,
      forbidNonWhitelisted: true,
    }),
  );

  app.enableCors({
    origin: 'http://localhost:3000', // o '*' para permitir todos los orígenes
    methods: ['GET','POST','PUT','DELETE','OPTIONS'],
  });

  await app.listen(process.env.PORT ?? 4000);
}
bootstrap();
