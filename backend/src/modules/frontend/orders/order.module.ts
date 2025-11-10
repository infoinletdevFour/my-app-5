import { Module } from '@nestjs/common';
import { OrderController } from './order.controller';
import { OrderService } from './order.service';
import { FluxezModule } from '../../fluxez/fluxez.module';

@Module({
  imports: [FluxezModule],
  controllers: [OrderController],
  providers: [
    OrderService
  ],
  exports: [OrderService],
})
export class FrontendOrderModule {}
