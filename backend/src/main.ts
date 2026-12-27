import { NestFactory } from '@nestjs/core';
import { NestExpressApplication } from '@nestjs/platform-express';
import { join } from 'path';
import { AppModule } from './app.module';
import { AppConfig } from './config/app-config';
import { setupApp } from './setup-app';

async function start() {
  const app = await NestFactory.create<NestExpressApplication>(AppModule);
  setupApp(app);

  // Lets us open the pages from the backend when we work without Docker.
  app.useStaticAssets(join(process.cwd(), '..', 'frontend'));

  await app.listen(AppConfig.getInstance().port);
}

void start();
