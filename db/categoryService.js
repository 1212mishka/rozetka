// Сервис для работы с категориями

import db from './index';
import { categories } from './schema';
import { eq } from 'drizzle-orm';

// Добавить новую категорию
export const addCategory = async (categoryData) => {
  const result = await db.insert(categories).values(categoryData).returning();
  return result[0];
};

// Получить все категории
export const getAllCategories = async () => {
  return await db.select().from(categories);
};

// Получить категорию по ID
export const getCategoryById = async (id) => {
  const result = await db.select().from(categories).where(eq(categories.id, id));
  return result[0];
};

// Обновить категорию
export const updateCategory = async (id, updates) => {
  const result = await db.update(categories).set(updates).where(eq(categories.id, id)).returning();
  return result[0];
};

// Удалить категорию
export const deleteCategory = async (id) => {
  await db.delete(categories).where(eq(categories.id, id));
};
