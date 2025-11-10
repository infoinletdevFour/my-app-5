import { Module } from '@nestjs/common';
import { VendorOrderController } from './vendor-order.controller';
import { VendorOrderService } from './vendor-order.service';
import { FluxezModule } from '../../fluxez/fluxez.module';

@Module({
  imports: [FluxezModule],
  controllers: [VendorOrderController],
  providers: [
    VendorOrderService
  ],
  exports: [VendorOrderService],
})
export class VendorOrderModule {}
