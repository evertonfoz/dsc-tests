import 'dotenv/config';
import { DataSource } from 'typeorm';
import { OrderEntity } from '../infrastructure/persistence/orders/order.orm-entity.js';
import { ProductOrmEntity } from '../infrastructure/persistence/products/product.orm-entity.js';
import { UserOrmEntity } from '../infrastructure/persistence/users/user.orm-entity.js';

const isTsRuntime = import.meta.url.endsWith('.ts');

export default new DataSource({
  type: 'postgres',
  host: process.env.DB_HOST,
  port: Number(process.env.DB_PORT),
  username: process.env.DB_USERNAME,
  password: process.env.DB_PASSWORD,
  database: process.env.DB_NAME,
  entities: [OrderEntity, ProductOrmEntity, UserOrmEntity],
  migrations: [
    isTsRuntime
      ? 'src/database/migrations/*.ts'
      : 'dist/database/migrations/*.js',
  ],
  synchronize: false,
});
