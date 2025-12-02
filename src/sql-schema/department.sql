CREATE TABLE `department` (
  `id` varchar(36) NOT NULL,
  `name` varchar(400) NOT NULL,
  `code` varchar(400) NOT NULL,
  `description` varchar(255) NULL,
  `companies` json NULL,
  `isActive` tinyint NOT NULL DEFAULT 1,
  `createdAt` timestamp(6) NOT NULL DEFAULT CURRENT_TIMESTAMP(6),
  `updatedAt` timestamp(6) NOT NULL DEFAULT CURRENT_TIMESTAMP(6) ON UPDATE CURRENT_TIMESTAMP(6),
  PRIMARY KEY (`id`)
) ENGINE = InnoDB;
