CREATE TABLE `separation_task` (
  `id` varchar(36) NOT NULL,
  `separationId` varchar(36) NOT NULL,
  `title` varchar(160) NOT NULL,
  `description` text NULL,
  `priority` enum('low', 'medium', 'high', 'critical') NOT NULL DEFAULT 'medium',
  `status` enum(
    'pending',
    'in_progress',
    'blocked',
    'completed',
    'canceled'
  ) NOT NULL DEFAULT 'pending',
  `assignedTo` int NULL,
  `dueDate` date NULL,
  `completedAt` timestamp NULL,
  `completedBy` int NULL,
  `remarks` text NULL,
  `isActive` tinyint NOT NULL DEFAULT 1,
  `createdAt` timestamp(6) NOT NULL DEFAULT CURRENT_TIMESTAMP(6),
  `updatedAt` timestamp(6) NOT NULL DEFAULT CURRENT_TIMESTAMP(6) ON UPDATE CURRENT_TIMESTAMP(6),
  INDEX `IDX_separation_task_dueDate` (`dueDate`),
  INDEX `IDX_separation_task_assignedTo` (`assignedTo`),
  INDEX `IDX_separation_task_status` (`status`),
  INDEX `IDX_separation_task_separationId` (`separationId`),
  PRIMARY KEY (`id`)
) ENGINE = InnoDB;
