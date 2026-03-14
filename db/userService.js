import db from './index';
import { users } from './schema';
import { eq } from 'drizzle-orm';

// Регистрация нового пользователя
export const registerUser = async (firstName, lastName, email, phone, password) => {
  try {
    const existingUser = await getUserByEmail(email);
    if (existingUser) {
      throw new Error('Email уже зарегистрирован');
    }
    
    const result = await db.insert(users).values({
      firstName,
      lastName,
      email,
      phone,
      password,
    }).returning();
    
    return result[0];
  } catch (e) {
    console.warn('registerUser error:', e);
    throw e;
  }
};

// Получить пользователя по email
export const getUserByEmail = async (email) => {
  try {
    console.log('getUserByEmail:', email);
    const result = await db.select().from(users).where(eq(users.email, email));
    console.log('getUserByEmail result:', result);
    return result[0] || null;
  } catch (e) {
    console.warn('getUserByEmail error:', e);
    return null;
  }
};

// Проверить пароль пользователя
export const authenticateUser = async (email, password) => {
  try {
    console.log('authenticateUser:', email);
    const user = await getUserByEmail(email);
    console.log('authenticateUser found user:', user);
    if (!user) {
      throw new Error('Пользователь не найден');
    }
    
    if (user.password !== password) {
      throw new Error('Неверный пароль');
    }
    
    return user;
  } catch (e) {
    console.warn('authenticateUser error:', e);
    throw e;
  }
};

// Получить пользователя по ID
export const getUserById = async (id) => {
  try {
    const result = await db.select().from(users).where(eq(users.id, id));
    return result[0] || null;
  } catch (e) {
    console.warn('getUserById error:', e);
    return null;
  }
};

// Получить всех пользователей
export const getAllUsers = async () => {
  try {
    return await db.select().from(users);
  } catch (e) {
    console.warn('getAllUsers error:', e);
    return [];
  }
};

// Создать демо-пользователя если его нет
export const createDemoUserIfNotExists = async () => {
  try {
    console.log('Creating demo user...');
    const demoUser = await getUserByEmail('demo@local');
    console.log('Demo user check result:', demoUser);
    
    if (!demoUser) {
      console.log('Demo user not found, creating...');
      try {
        const created = await registerUser('Demo', 'User', 'demo@local', '0000000000', 'Demo1234');
        console.log('Demo user created:', created);
        return { created: true, user: created, credentials: { email: 'demo@local', password: 'Demo1234' } };
      } catch (regError) {
        console.warn('Error registering demo user:', regError);
        return { created: false, credentials: { email: 'demo@local', password: 'Demo1234' } };
      }
    }
    console.log('Demo user already exists');
    return { created: false, user: demoUser, credentials: { email: 'demo@local', password: 'Demo1234' } };
  } catch (e) {
    console.warn('createDemoUserIfNotExists error:', e);
    return { created: false, credentials: { email: 'demo@local', password: 'Demo1234' } };
  }
};
