import { Module } from '@nestjs/common';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { TypeOrmModule } from '@nestjs/typeorm';

import { EtudiantsModule } from './etudiants/etudiants.module.js';
import { CoursModule } from './cours/cours.module.js';
import { InscriptionsModule } from './inscriptions/inscriptions.module.js';

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
    }),

    TypeOrmModule.forRootAsync({
      inject: [ConfigService],

      useFactory: (config: ConfigService) => ({
        type: 'mysql',

        host: config.getOrThrow<string>('DB_HOST'),

        port: Number(
          config.getOrThrow<string>('DB_PORT')
        ),

        username: config.getOrThrow<string>('DB_USERNAME'),

        password: config.getOrThrow<string>('DB_PASSWORD'),

        database: config.getOrThrow<string>('DB_DATABASE'),

        autoLoadEntities: true,

        synchronize: true,
      }),
    }),

    EtudiantsModule,
    CoursModule,
    InscriptionsModule,
  ],
})
export class AppModule {}