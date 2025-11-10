import { Module } from '@nestjs/common';
import { ProductController } from './product.controller';
import { ProductService } from './product.service';
import { FluxezModule } from '../../fluxez/fluxez.module';

@Module({
  imports: [FluxezModule],
  controllers: [ProductController],
  providers: [
    ProductService
  ],
  exports: [ProductService],
})
export class FrontendProductModule {}
