CREATE TABLE `roles` (
  `id` varchar(36) NOT NULL,
  `name` varchar(120) NOT NULL,
  `description` text NULL,
  `attendance` varchar(80) NULL,
  `exitProcess` varchar(80) NULL,
  `globalSettings` varchar(80) NULL,
  `onboarding` varchar(80) NULL,
  `payroll` varchar(80) NULL,
  `roll` varchar(80) NULL,
  `isActive` tinyint NOT NULL DEFAULT 1,
  `createdAt` timestamp(6) NOT NULL DEFAULT CURRENT_TIMESTAMP(6),
  `updatedAt` timestamp(6) NOT NULL DEFAULT CURRENT_TIMESTAMP(6) ON UPDATE CURRENT_TIMESTAMP(6),
  UNIQUE INDEX `IDX_648e3f5447f725579d7d4ffdfb` (`name`),
  PRIMARY KEY (`id`)
) ENGINE = InnoDB;
