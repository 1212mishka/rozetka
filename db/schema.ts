import { sqliteTable, integer, text } from 'drizzle-orm/sqlite-core';

export const products = sqliteTable('products', {
  id: integer('id').primaryKey({ autoIncrement: true }),

  model: text('model').notNull(),

  price: integer('price').notNull(),

  brand: text('brand').notNull(),

  isSale: integer('is_sale', { mode: 'boolean' })
    .notNull()
    .default(false),
});

export const phones = sqliteTable('phones', {
  id: integer('id').primaryKey({ autoIncrement: true }),
  model: text('model').notNull(), // Бренд телефона
  phoneModel: text('phone_model').notNull(), // Модель телефона
  price: integer('price').notNull(),
  promotion: integer('promotion', { mode: 'boolean' }).notNull().default(false),
  photo: text('photo'), // URL или путь к фото
  description: text('description'),
});

export const categories = sqliteTable('categories', {
  id: integer('id').primaryKey({ autoIncrement: true }),
  name: text('name').notNull(), // Название категории, например "Айфоны", "Компьютеры"
  description: text('description'),
});

export const users = sqliteTable('users', {
  id: integer('id').primaryKey({ autoIncrement: true }),
  firstName: text('first_name').notNull(),
  lastName: text('last_name').notNull(),
  email: text('email').notNull().unique(),
  phone: text('phone').notNull(),
  password: text('password').notNull(),
});

export const orders = sqliteTable('orders', {
  id: integer('id').primaryKey({ autoIncrement: true }),
  userId: integer('user_id').notNull(),
  items: text('items').notNull(), // JSON array stored as text
  status: text('status').notNull().default('processing'),
  createdAt: text('created_at').notNull(),
});
