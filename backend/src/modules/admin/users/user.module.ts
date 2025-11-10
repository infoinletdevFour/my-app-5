import { Module } from '@nestjs/common';
import { UserController } from './user.controller';
import { UserService } from './user.service';
import { FluxezModule } from '../../fluxez/fluxez.module';

@Module({
  imports: [FluxezModule],
  controllers: [UserController],
  providers: [
    UserService
  ],
  exports: [UserService],
})
export class AdminUserModule {}
