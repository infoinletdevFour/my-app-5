import { Module } from '@nestjs/common';
import { ProductDetailController } from './product-detail.controller';
import { ProductDetailService } from './product-detail.service';
import { FluxezModule } from '../../fluxez/fluxez.module';

@Module({
  imports: [FluxezModule],
  controllers: [ProductDetailController],
  providers: [
    ProductDetailService
  ],
  exports: [ProductDetailService],
})
export class FrontendProductDetailModule {}
