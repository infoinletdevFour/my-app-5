import { Module } from '@nestjs/common';
import { HomeController } from './home.controller';
import { HomeService } from './home.service';
import { FluxezModule } from '../../fluxez/fluxez.module';

@Module({
  imports: [FluxezModule],
  controllers: [HomeController],
  providers: [
    HomeService
  ],
  exports: [HomeService],
})
export class FrontendHomeModule {}
