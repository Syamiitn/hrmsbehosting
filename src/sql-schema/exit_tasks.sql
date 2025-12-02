CREATE TABLE `exit_tasks` (
  `id` varchar(36) NOT NULL,
  `employeeId` char NOT NULL,
  `title` varchar(160) NOT NULL,
  `description` text NULL,
  `status` enum('pending', 'in_progress', 'completed', 'canceled') NOT NULL DEFAULT 'pending',
  `dueDate` date NULL,
  `completedAt` timestamp NULL,
  `assignedToId` char NULL,
  `isMandatory` tinyint NOT NULL DEFAULT 1,
  `isActive` tinyint NOT NULL DEFAULT 1,
  `createdAt` timestamp(6) NOT NULL DEFAULT CURRENT_TIMESTAMP(6),
  `updatedAt` timestamp(6) NOT NULL DEFAULT CURRENT_TIMESTAMP(6) ON UPDATE CURRENT_TIMESTAMP(6),
  INDEX `IDX_exit_task_dueDate` (`dueDate`),
  INDEX `IDX_exit_task_status` (`status`),
  INDEX `IDX_exit_task_employee` (`employeeId`),
  PRIMARY KEY (`id`)
) ENGINE = InnoDB;
