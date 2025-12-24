import { relations } from "drizzle-orm";
import { boolean, index, text, uuid, varchar } from "drizzle-orm/pg-core";

import { user } from "./auth-schema";
import { appSchema, baseFields } from "./db-schema";

export const posts = appSchema.table(
  "post",
  (d) => ({
    id: d.integer().primaryKey().generatedByDefaultAsIdentity(),
    name: d.varchar({ length: 256 }),
    createdById: d
      .varchar({ length: 255 })
      .notNull()
      .references(() => user.id),
    createdAt: d
      .timestamp({ withTimezone: true })
      .$defaultFn(() => new Date())
      .notNull(),
    updatedAt: d.timestamp({ withTimezone: true }).$onUpdate(() => new Date()),
  }),
  (t) => [
    index("created_by_idx").on(t.createdById),
    index("name_idx").on(t.name),
  ],
);

export const tasks = appSchema.table(
  "task",
  {
    ...baseFields,
    // id: integer().primaryKey().generatedByDefaultAsIdentity(),
    // createdAt: timestamp({ withTimezone: true }).defaultNow().notNull(),
    // updatedAt: timestamp({ withTimezone: true })
    //   .$onUpdate(() => new Date())
    //   .notNull(),
    title: varchar({ length: 256 }).notNull(),
    description: text(),
    completed: boolean().default(false).notNull(),
    userId: text()
      .notNull()
      .references(() => user.id, { onDelete: "cascade" }),
  },
  (t) => [
    index("task_userId_idx").on(t.userId),
    index("task_completed_idx").on(t.completed),
  ],
);

export const checklistItems = appSchema.table(
  "checklist",
  {
    ...baseFields,
    // id: integer().primaryKey().generatedByDefaultAsIdentity(),
    // createdAt: timestamp({ withTimezone: true }).defaultNow().notNull(),
    // updatedAt: timestamp({ withTimezone: true })
    //   .$onUpdate(() => new Date())
    //   .notNull(),
    title: varchar({ length: 256 }).notNull(),
    completed: boolean().default(false).notNull(),
    taskId: uuid()
      .notNull()
      .references(() => tasks.id, { onDelete: "cascade" }),
  },
  (t) => [index("checklist_taskId_idx").on(t.taskId)],
);

export const taskRelations = relations(tasks, ({ one, many }) => ({
  user: one(user, {
    fields: [tasks.userId],
    references: [user.id],
  }),
  checklistItems: many(checklistItems),
}));

export const checklistItemRelations = relations(checklistItems, ({ one }) => ({
  task: one(tasks, {
    fields: [checklistItems.taskId],
    references: [tasks.id],
  }),
}));
