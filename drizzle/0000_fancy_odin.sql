CREATE TABLE `products` (
	`id` integer PRIMARY KEY AUTOINCREMENT NOT NULL,
	`model` text NOT NULL,
	`price` integer NOT NULL,
	`brand` text NOT NULL,
	`is_sale` integer DEFAULT false NOT NULL
);
