import { Module } from '@nestjs/common';
import { VendorProfileController } from './vendor-profile.controller';
import { VendorProfileService } from './vendor-profile.service';
import { FluxezModule } from '../../fluxez/fluxez.module';

@Module({
  imports: [FluxezModule],
  controllers: [VendorProfileController],
  providers: [
    VendorProfileService
  ],
  exports: [VendorProfileService],
})
export class VendorProfileModule {}
