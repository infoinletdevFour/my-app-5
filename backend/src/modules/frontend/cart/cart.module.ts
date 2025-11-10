import { Module } from '@nestjs/common';
import { CartController } from './cart.controller';
import { CartService } from './cart.service';
import { FluxezModule } from '../../fluxez/fluxez.module';

@Module({
  imports: [FluxezModule],
  controllers: [CartController],
  providers: [
    CartService
  ],
  exports: [CartService],
})
export class FrontendCartModule {}
