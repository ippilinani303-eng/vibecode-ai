
  import { NestFactory } from '@nestjs/core';
  import { AppModule } from './app.module.js';

  async function bootstrap() {
    const app = await NestFactory.create(AppModule);

    // Essential for cross-origin requests
    app.enableCors();

    // Listen on the port provided by Render (process.env.PORT) or 3000
    const port = process.env.PORT || 3000;
    await app.listen(port, '0.0.0.0');
    console.log(`Application is running on: ${await app.getUrl()}`);
  }
  bootstrap();