import { Module } from '@nestjs/common';
import { SettingController } from './setting.controller';
import { SettingService } from './setting.service';
import { FluxezModule } from '../../fluxez/fluxez.module';

@Module({
  imports: [FluxezModule],
  controllers: [SettingController],
  providers: [
    SettingService
  ],
  exports: [SettingService],
})
export class AdminSettingModule {}
