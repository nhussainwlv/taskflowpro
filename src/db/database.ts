/**
 * IndexedDB Database Module
 * 
 * Handles all database operations for offline-first task management.
 * Uses idb library for type-safe IndexedDB access.
 * 
 * Database Structure:
 * - Tasks: User tasks with relationships to projects
 * - Projects: Task organization containers
 * - Users: User profile data
 * - SyncQueue: Offline actions queued for sync
 * 
 * All operations are transactional and support offline mode.
 */

import { openDB, DBSchema, IDBPDatabase } from 'idb';

export interface Task {
  id: string;
  title: string;
  description?: string;
  completed: boolean;
  dueDate?: number;
  priority: 'low' | 'medium' | 'high';
  projectId?: string;
  userId: string;
  createdAt: number;
  updatedAt: number;
  synced: boolean;
  deleted: boolean;
}

export interface Project {
  id: string;
  name: string;
  description?: string;
  color: string;
  userId: string;
  createdAt: number;
  updatedAt: number;
  synced: boolean;
  deleted: boolean;
}

export interface User {
  id: string;
  name: string;
  username?: string; // Display username/handle (e.g., @johndoe)
  email: string;
  avatar?: string;
  createdAt: number;
  updatedAt: number;
}

export interface SyncQueue {
  id: string;
  type: 'task' | 'project' | 'user';
  action: 'create' | 'update' | 'delete';
  entityId: string;
  data: any;
  retryCount: number;
  lastAttempt: number;
  createdAt: number;
}

interface TaskFlowDB extends DBSchema {
  tasks: {
    key: string;
    value: Task;
    indexes: { 'by-project': string; 'by-user': string; 'by-dueDate': number; 'by-synced': boolean };
  };
  projects: {
    key: string;
    value: Project;
    indexes: { 'by-user': string; 'by-synced': boolean };
  };
  users: {
    key: string;
    value: User;
  };
  syncQueue: {
    key: string;
    value: SyncQueue;
    indexes: { 'by-type': string; 'by-retryCount': number };
  };
}

// Singleton database instance - initialized once and reused
let dbInstance: IDBPDatabase<TaskFlowDB> | null = null;

/**
 * Initializes the IndexedDB database with schema versioning
 * 
 * Creates object stores and indexes for:
 * - Tasks: with indexes for project, user, due date, and sync status
 * - Projects: with indexes for user and sync status
 * - Users: simple key-value store
 * - SyncQueue: with indexes for type and retry count
 * 
 * Supports migration when schema version changes
 * 
 * @returns Promise resolving to database instance
 */
export async function initDB(): Promise<IDBPDatabase<TaskFlowDB>> {
  // Return existing instance if already initialized
  if (dbInstance) {
    return dbInstance;
  }

  // Open database with version 1
  // Increment version number when schema changes
  dbInstance = await openDB<TaskFlowDB>('taskflow-pro', 1, {
    upgrade(db, oldVersion, newVersion, transaction) {
      // Migration logic runs here when version changes
      // Tasks store
      if (!db.objectStoreNames.contains('tasks')) {
        const taskStore = db.createObjectStore('tasks', { keyPath: 'id' });
        taskStore.createIndex('by-project', 'projectId');
        taskStore.createIndex('by-user', 'userId');
        taskStore.createIndex('by-dueDate', 'dueDate');
        taskStore.createIndex('by-synced', 'synced');
      }

      // Projects store
      if (!db.objectStoreNames.contains('projects')) {
        const projectStore = db.createObjectStore('projects', { keyPath: 'id' });
        projectStore.createIndex('by-user', 'userId');
        projectStore.createIndex('by-synced', 'synced');
      }

      // Users store
      if (!db.objectStoreNames.contains('users')) {
        db.createObjectStore('users', { keyPath: 'id' });
      }

      // Sync queue store
      if (!db.objectStoreNames.contains('syncQueue')) {
        const syncStore = db.createObjectStore('syncQueue', { keyPath: 'id' });
        syncStore.createIndex('by-type', 'type');
        syncStore.createIndex('by-retryCount', 'retryCount');
      }
    }
  });

  return dbInstance;
}

export async function getDB(): Promise<IDBPDatabase<TaskFlowDB>> {
  if (!dbInstance) {
    return await initDB();
  }
  return dbInstance;
}

/**
 * Task Operations
 * 
 * All task operations automatically queue sync actions for offline support.
 * Tasks are marked as unsynced until successfully synced with backend.
 */

/**
 * Creates a new task and queues it for sync
 * 
 * @param task - Task data without auto-generated fields
 * @returns Created task with generated ID and timestamps
 */
export async function createTask(task: Omit<Task, 'id' | 'createdAt' | 'updatedAt' | 'synced' | 'deleted'>): Promise<Task> {
  const db = await getDB();
  const newTask: Task = {
    ...task,
    id: crypto.randomUUID(),
    createdAt: Date.now(),
    updatedAt: Date.now(),
    synced: false,
    deleted: false
  };

  await db.add('tasks', newTask);
  await queueSync('task', 'create', newTask.id, newTask);
  return newTask;
}

export async function updateTask(id: string, updates: Partial<Task>): Promise<Task> {
  const db = await getDB();
  const task = await db.get('tasks', id);
  if (!task) throw new Error('Task not found');

  const updatedTask: Task = {
    ...task,
    ...updates,
    updatedAt: Date.now(),
    synced: false
  };

  await db.put('tasks', updatedTask);
  await queueSync('task', 'update', id, updatedTask);
  return updatedTask;
}

export async function deleteTask(id: string): Promise<void> {
  const db = await getDB();
  const task = await db.get('tasks', id);
  if (!task) throw new Error('Task not found');

  const deletedTask: Task = {
    ...task,
    deleted: true,
    updatedAt: Date.now(),
    synced: false
  };

  await db.put('tasks', deletedTask);
  await queueSync('task', 'delete', id, deletedTask);
}

export async function getTasks(userId: string, projectId?: string): Promise<Task[]> {
  const db = await getDB();
  const index = projectId ? db.transaction('tasks').store.index('by-project') : db.transaction('tasks').store.index('by-user');
  const tasks = await index.getAll(projectId || userId);
  return tasks.filter(t => !t.deleted);
}

// Project operations
export async function createProject(project: Omit<Project, 'id' | 'createdAt' | 'updatedAt' | 'synced' | 'deleted'>): Promise<Project> {
  const db = await getDB();
  const newProject: Project = {
    ...project,
    id: crypto.randomUUID(),
    createdAt: Date.now(),
    updatedAt: Date.now(),
    synced: false,
    deleted: false
  };

  await db.add('projects', newProject);
  await queueSync('project', 'create', newProject.id, newProject);
  return newProject;
}

export async function getProjects(userId: string): Promise<Project[]> {
  const db = await getDB();
  const index = db.transaction('projects').store.index('by-user');
  const projects = await index.getAll(userId);
  return projects.filter(p => !p.deleted);
}

/**
 * Sync Queue Operations
 * 
 * Manages offline action queue for background sync.
 * Uses exponential backoff for retry logic.
 */

/**
 * Queues an action for background sync when connection is restored
 * 
 * This is called automatically by create/update/delete operations.
 * The sync service will process these when online.
 * 
 * @param type - Type of entity (task, project, user)
 * @param action - Action type (create, update, delete)
 * @param entityId - ID of the entity
 * @param data - Entity data to sync
 */
async function queueSync(type: SyncQueue['type'], action: SyncQueue['action'], entityId: string, data: any): Promise<void> {
  const db = await getDB();
  const syncItem: SyncQueue = {
    id: crypto.randomUUID(),
    type,
    action,
    entityId,
    data,
    retryCount: 0,
    lastAttempt: 0,
    createdAt: Date.now()
  };

  await db.add('syncQueue', syncItem);
}

export async function getSyncQueue(): Promise<SyncQueue[]> {
  const db = await getDB();
  return await db.getAll('syncQueue');
}

export async function removeSyncItem(id: string): Promise<void> {
  const db = await getDB();
  await db.delete('syncQueue', id);
}

export async function updateSyncItem(id: string, updates: Partial<SyncQueue>): Promise<void> {
  const db = await getDB();
  const item = await db.get('syncQueue', id);
  if (!item) return;

  const updated = { ...item, ...updates };
  await db.put('syncQueue', updated);
}

