CREATE TABLE `asset_assignments` (
  `id` varchar(36) NOT NULL,
  `assetId` char NOT NULL,
  `employeeId` char NOT NULL,
  `assignedAt` timestamp NOT NULL DEFAULT CURRENT_TIMESTAMP,
  `dueDate` date NULL,
  `returnedAt` timestamp NULL,
  `status` enum(
    'active',
    'returned',
    'overdue',
    'lost',
    'damaged'
  ) NOT NULL DEFAULT 'active',
  `conditionOnAssign` varchar(120) NULL,
  `conditionOnReturn` varchar(120) NULL,
  `notes` text NULL,
  `isActive` tinyint NOT NULL DEFAULT 1,
  `createdAt` timestamp(6) NOT NULL DEFAULT CURRENT_TIMESTAMP(6),
  `updatedAt` timestamp(6) NOT NULL DEFAULT CURRENT_TIMESTAMP(6) ON UPDATE CURRENT_TIMESTAMP(6),
  INDEX `IDX_asset_assignment_employeeId` (`employeeId`),
  INDEX `IDX_asset_assignment_assetId` (`assetId`),
  PRIMARY KEY (`id`)
) ENGINE = InnoDB;
