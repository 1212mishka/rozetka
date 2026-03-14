CREATE TABLE `phones` (
	`id` integer PRIMARY KEY AUTOINCREMENT NOT NULL,
	`model` text NOT NULL,
	`phone_model` text NOT NULL,
	`price` integer NOT NULL,
	`promotion` integer DEFAULT false NOT NULL,
	`photo` text,
	`description` text
);
