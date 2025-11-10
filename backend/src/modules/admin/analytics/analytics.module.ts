import { Module } from '@nestjs/common';
import { AnalyticsController } from './analytics.controller';
import { AnalyticsService } from './analytics.service';
import { FluxezModule } from '../../fluxez/fluxez.module';

@Module({
  imports: [FluxezModule],
  controllers: [AnalyticsController],
  providers: [
    AnalyticsService
  ],
  exports: [AnalyticsService],
})
export class AdminAnalyticsModule {}
