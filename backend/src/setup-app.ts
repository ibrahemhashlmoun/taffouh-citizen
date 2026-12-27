import { INestApplication, ValidationPipe } from '@nestjs/common';

// Settings used by the real application and by the integration tests.
export function setupApp(app: INestApplication) {
  app.setGlobalPrefix('api');
  app.useGlobalPipes(new ValidationPipe({ whitelist: true, transform: true }));
}
