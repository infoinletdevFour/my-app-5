import { Module } from '@nestjs/common';
import { EarningController } from './earning.controller';
import { EarningService } from './earning.service';
import { FluxezModule } from '../../fluxez/fluxez.module';

@Module({
  imports: [FluxezModule],
  controllers: [EarningController],
  providers: [
    EarningService
  ],
  exports: [EarningService],
})
export class VendorEarningModule {}
