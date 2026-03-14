CREATE TABLE `orders` (
  `id` integer PRIMARY KEY AUTOINCREMENT NOT NULL,
  `user_id` integer NOT NULL,
  `items` text NOT NULL,
  `status` text NOT NULL DEFAULT 'processing',
  `created_at` text NOT NULL
);
