CREATE TABLE `payroll_run_item_breakups` (
  `id` varchar(36) NOT NULL,
  `payrollRunItemId` char NOT NULL,
  `type` enum('earning', 'deduction') NOT NULL DEFAULT 'earning',
  `componentName` varchar(120) NOT NULL,
  `amount` decimal(14, 2) NOT NULL DEFAULT '0.00',
  `isTaxable` tinyint NOT NULL DEFAULT 0,
  `notes` text NULL,
  `isActive` tinyint NOT NULL DEFAULT 1,
  `createdAt` timestamp(6) NOT NULL DEFAULT CURRENT_TIMESTAMP(6),
  `updatedAt` timestamp(6) NOT NULL DEFAULT CURRENT_TIMESTAMP(6) ON UPDATE CURRENT_TIMESTAMP(6),
  INDEX `IDX_breakup_type` (`type`),
  INDEX `IDX_breakup_item` (`payrollRunItemId`),
  UNIQUE INDEX `UQ_breakup_per_item` (`payrollRunItemId`, `type`, `componentName`),
  PRIMARY KEY (`id`)
) ENGINE = InnoDB;
