import { Injectable } from '@nestjs/common';

@Injectable()
export class AppService {
  getHello(): string {
    return 'Welcome to Bebecomce API - Baby & Kids Clothing E-commerce Platform';
  }
}
