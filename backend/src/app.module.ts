import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { ThrottlerModule } from '@nestjs/throttler';
import { FluxezModule } from './modules/fluxez/fluxez.module';
import { CommonModule } from './modules/common/common.module';
import { AuthModule } from './modules/auth/auth.module';
import { CacheModule } from '@nestjs/cache-manager';
import { EventEmitterModule } from '@nestjs/event-emitter';
import { FrontendHomeModule } from './modules/frontend/home/home.module';
import { FrontendProductModule } from './modules/frontend/products/product.module';
import { FrontendProductDetailModule } from './modules/frontend/product-detail/product-detail.module';
import { FrontendCartModule } from './modules/frontend/cart/cart.module';
import { FrontendCheckoutModule } from './modules/frontend/checkout/checkout.module';
import { FrontendProfileModule } from './modules/frontend/profile/profile.module';
import { FrontendOrderModule } from './modules/frontend/orders/order.module';
import { AdminDashboardModule } from './modules/admin/dashboard/dashboard.module';
import { AdminUserModule } from './modules/admin/users/user.module';
import { AdminProductModule } from './modules/admin/products/product.module';
import { AdminOrderModule } from './modules/admin/orders/order.module';
import { AdminAnalyticsModule } from './modules/admin/analytics/analytics.module';
import { AdminSettingModule } from './modules/admin/settings/setting.module';
import { VendorDashboardModule } from './modules/vendor/dashboard/dashboard.module';
import { VendorProductModule } from './modules/vendor/products/product.module';
import { VendorOrderModule } from './modules/vendor/vendor-orders/vendor-order.module';
import { VendorEarningModule } from './modules/vendor/earnings/earning.module';
import { VendorProfileModule } from './modules/vendor/vendor-profile/vendor-profile.module';

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
      envFilePath: '.env',
    }),
    ThrottlerModule.forRoot([{
      ttl: 60000,
      limit: 10,
    }]),
    CacheModule.register({
      isGlobal: true,
      ttl: 300, // 5 minutes default TTL
      max: 1000, // maximum number of items in cache
    }),
    EventEmitterModule.forRoot(),
    FluxezModule,
    CommonModule,
    AuthModule,
    FrontendHomeModule,
    FrontendProductModule,
    FrontendProductDetailModule,
    FrontendCartModule,
    FrontendCheckoutModule,
    FrontendProfileModule,
    FrontendOrderModule,
    AdminDashboardModule,
    AdminUserModule,
    AdminProductModule,
    AdminOrderModule,
    AdminAnalyticsModule,
    AdminSettingModule,
    VendorDashboardModule,
    VendorProductModule,
    VendorOrderModule,
    VendorEarningModule,
    VendorProfileModule,
  ],
})
export class AppModule {}
