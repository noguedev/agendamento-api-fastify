import { db } from '../db/index.js'
import type { users } from './schema.js';

export type Database = typeof db;
export type User = typeof users.$inferInsert;