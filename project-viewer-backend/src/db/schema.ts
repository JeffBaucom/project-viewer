import { pgTable, uuid, text, timestamp, primaryKey } from "drizzle-orm/pg-core";

// ---------------------------
// project_folders
// ---------------------------
export const projectFolders = pgTable("project_folders", {
    id: uuid("id").primaryKey().defaultRandom(),
    name: text("name").notNull(),
    path: text("path").notNull(),
    createdAt: timestamp("created_at").defaultNow(),
    updatedAt: timestamp("updated_at").defaultNow(),
});

// ---------------------------
// project_files
// ---------------------------
export const projectFiles = pgTable("project_files", {
    id: uuid("id").primaryKey().defaultRandom(),
    folderId: uuid("folder_id")
        .notNull()
        .references(() => projectFolders.id, { onDelete: "cascade" }),
    name: text("name").notNull(),
    path: text("path").notNull(),
    program: text("program").notNull(), // e.g. 'ableton'
    status: text("status", {
        enum: ["idea", "in_progress", "done"],
    }).default("idea"),
    notes: text("notes"),
    createdAt: timestamp("created_at").defaultNow(),
    updatedAt: timestamp("updated_at").defaultNow(),
});

// ---------------------------
// tags
// ---------------------------
export const tags = pgTable("tags", {
    id: uuid("id").primaryKey().defaultRandom(),
    name: text("name").notNull().unique(),
});

// ---------------------------
// file_tags (many-to-many)
// ---------------------------
export const fileTags = pgTable(
    "file_tags",
    {
        fileId: uuid("file_id")
            .notNull()
            .references(() => projectFiles.id, { onDelete: "cascade" }),
        tagId: uuid("tag_id")
            .notNull()
            .references(() => tags.id, { onDelete: "cascade" }),
    },
    (t) => ({
        pk: primaryKey({ columns: [t.fileId, t.tagId] }),
    })
);

// ---------------------------
// project_groups
// ---------------------------
export const projectGroups = pgTable("project_groups", {
    id: uuid("id").primaryKey().defaultRandom(),
    name: text("name").notNull(),
    description: text("description"),
    createdAt: timestamp("created_at").defaultNow(),
});

// ---------------------------
// group_projects (many-to-many)
// ---------------------------
export const groupProjects = pgTable(
    "group_projects",
    {
        groupId: uuid("group_id")
            .notNull()
            .references(() => projectGroups.id, { onDelete: "cascade" }),
        fileId: uuid("file_id")
            .notNull()
            .references(() => projectFiles.id, { onDelete: "cascade" }),
    },
    (t) => ({
        pk: primaryKey({ columns: [t.groupId, t.fileId] }),
    })
);
