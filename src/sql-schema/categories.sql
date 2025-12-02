CREATE TABLE `categories` (
  `id` varchar(36) NOT NULL,
  `name` varchar(150) NOT NULL,
  `description` text NULL,
  `isActive` tinyint NOT NULL DEFAULT 1,
  `createdAt` timestamp(6) NOT NULL DEFAULT CURRENT_TIMESTAMP(6),
  `updatedAt` timestamp(6) NOT NULL DEFAULT CURRENT_TIMESTAMP(6) ON UPDATE CURRENT_TIMESTAMP(6),
  UNIQUE INDEX `IDX_8b0be371d28245da6e4f4b6187` (`name`),
  PRIMARY KEY (`id`)
) ENGINE = InnoDB;
