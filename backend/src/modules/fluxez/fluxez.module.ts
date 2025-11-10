import { Module, Global } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { FluxezService } from './fluxez.service';

@Global()
@Module({
  imports: [ConfigModule],
  providers: [FluxezService],
  exports: [FluxezService],
})
export class FluxezModule {}
