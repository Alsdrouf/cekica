import type { Server } from "node:http";

import { NestFactory } from "@nestjs/core";
import type { NestExpressApplication } from "@nestjs/platform-express";
import { WsAdapter } from "@nestjs/platform-ws";
import helmet from "helmet";

import { AppModule } from "./app.module.js";
import type { Config } from "./config.js";

export type RunningApp = { server: Server; close: () => Promise<void> };

export async function startApp(config: Config): Promise<RunningApp> {
  const app = await NestFactory.create<NestExpressApplication>(
    AppModule.with(config),
  );
  app.disable("x-powered-by");
  app.use(helmet());
  app.setGlobalPrefix("api");
  app.useWebSocketAdapter(new WsAdapter(app));
  app.enableShutdownHooks();
  await app.listen(config.port);
  return {
    server: app.getHttpServer(),
    close: (): Promise<void> => app.close(),
  };
}
