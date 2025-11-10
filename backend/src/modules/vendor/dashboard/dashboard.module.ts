import { Module } from '@nestjs/common';
import { DashboardController } from './dashboard.controller';
import { DashboardService } from './dashboard.service';
import { FluxezModule } from '../../fluxez/fluxez.module';

@Module({
  imports: [FluxezModule],
  controllers: [DashboardController],
  providers: [
    DashboardService
  ],
  exports: [DashboardService],
})
export class VendorDashboardModule {}
