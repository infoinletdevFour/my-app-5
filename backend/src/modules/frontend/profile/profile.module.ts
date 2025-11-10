import { Module } from '@nestjs/common';
import { ProfileController } from './profile.controller';
import { ProfileService } from './profile.service';
import { FluxezModule } from '../../fluxez/fluxez.module';

@Module({
  imports: [FluxezModule],
  controllers: [ProfileController],
  providers: [
    ProfileService
  ],
  exports: [ProfileService],
})
export class FrontendProfileModule {}
