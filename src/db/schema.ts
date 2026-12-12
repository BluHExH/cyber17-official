/**
 * Drizzle ORM Schema for Cyber 17 Official
 *
 * Connect to PostgreSQL and run migrations when ready for production.
 * For now the app uses static data in /src/data.
 */

import {
  pgTable,
  text,
  boolean,
  integer,
  timestamp,
  jsonb,
  uuid,
} from "drizzle-orm/pg-core";

export const members = pgTable("members", {
  id: uuid("id").defaultRandom().primaryKey(),
  name: text("name").notNull(),
  slug: text("slug").notNull().unique(),
  role: text("role").notNull(),
  title: text("title"),
  bio: text("bio").notNull(),
  image: text("image"),
  skills: jsonb("skills").$type<string[]>().default([]),
  socials: jsonb("socials").$type<Record<string, string>>().default({}),
  isVisible: boolean("is_visible").default(true).notNull(),
  isFounder: boolean("is_founder").default(false).notNull(),
  order: integer("order").default(0).notNull(),
  createdAt: timestamp("created_at").defaultNow().notNull(),
  updatedAt: timestamp("updated_at").defaultNow().notNull(),
});

export const projects = pgTable("projects", {
  id: uuid("id").defaultRandom().primaryKey(),
  title: text("title").notNull(),
  slug: text("slug").notNull().unique(),
  description: text("description").notNull(),
  longDescription: text("long_description"),
  category: text("category").notNull(),
  techStack: jsonb("tech_stack").$type<string[]>().default([]),
  image: text("image"),
  githubUrl: text("github_url"),
  liveUrl: text("live_url"),
  status: text("status").notNull().default("Active"),
  isFeatured: boolean("is_featured").default(false).notNull(),
  order: integer("order").default(0).notNull(),
  createdAt: timestamp("created_at").defaultNow().notNull(),
  updatedAt: timestamp("updated_at").defaultNow().notNull(),
});

export const siteSettings = pgTable("site_settings", {
  id: uuid("id").defaultRandom().primaryKey(),
  key: text("key").notNull().unique(),
  value: text("value").notNull(),
  updatedAt: timestamp("updated_at").defaultNow().notNull(),
});

export const admins = pgTable("admins", {
  id: uuid("id").defaultRandom().primaryKey(),
  email: text("email").notNull().unique(),
  name: text("name").notNull(),
  passwordHash: text("password_hash").notNull(),
  role: text("role").default("admin").notNull(),
  createdAt: timestamp("created_at").defaultNow().notNull(),
});
