import { Module, type DynamicModule } from "@nestjs/common";

import { AccessService } from "./admin/access.service.js";
import { AdminController } from "./admin/admin.controller.js";
import { SessionController } from "./admin/session.controller.js";
import type { Config } from "./config.js";
import { HealthController } from "./health.controller.js";
import { LibraryService } from "./library/library.service.js";
import { ModsService, openMods } from "./mods/mods.service.js";
import { MapsController } from "./questions/maps.controller.js";
import { MapsService } from "./questions/maps.service.js";
import { MediaController } from "./questions/media.controller.js";
import { MediaService } from "./questions/media.service.js";
import { QuestionsService } from "./questions/questions.service.js";
import { RoomsGateway } from "./rooms/rooms.gateway.js";
import { RoomsService } from "./rooms/rooms.service.js";
import { CONFIG } from "./tokens.js";

@Module({})
export class AppModule {
  static with(config: Config): DynamicModule {
    return {
      module: AppModule,
      controllers: [
        HealthController,
        MediaController,
        MapsController,
        SessionController,
        AdminController,
      ],
      providers: [
        { provide: CONFIG, useValue: config },
        LibraryService,
        {
          provide: ModsService,
          useFactory: openMods,
          inject: [LibraryService, CONFIG],
        },
        AccessService,
        MapsService,
        MediaService,
        QuestionsService,
        RoomsService,
        RoomsGateway,
      ],
    };
  }
}
