CREATE TABLE `payroll_runs` (
  `id` varchar(36) NOT NULL,
  `code` varchar(40) NULL,
  `periodStart` date NOT NULL,
  `periodEnd` date NOT NULL,
  `payDate` date NULL,
  `status` enum(
    'draft',
    'processing',
    'processed',
    'paid',
    'canceled'
  ) NOT NULL DEFAULT 'draft',
  `totalEmployees` int UNSIGNED NOT NULL DEFAULT '0',
  `totalGross` decimal(14, 2) NOT NULL DEFAULT '0.00',
  `totalDeductions` decimal(14, 2) NOT NULL DEFAULT '0.00',
  `totalNet` decimal(14, 2) NOT NULL DEFAULT '0.00',
  `isLocked` tinyint NOT NULL DEFAULT 0,
  `isActive` tinyint NOT NULL DEFAULT 1,
  `notes` text NULL,
  `createdAt` timestamp(6) NOT NULL DEFAULT CURRENT_TIMESTAMP(6),
  `updatedAt` timestamp(6) NOT NULL DEFAULT CURRENT_TIMESTAMP(6) ON UPDATE CURRENT_TIMESTAMP(6),
  INDEX `IDX_payroll_payDate` (`payDate`),
  INDEX `IDX_payroll_periodStart` (`periodStart`),
  INDEX `IDX_payroll_status` (`status`),
  UNIQUE INDEX `IDX_d4cc301f47ece989f47432cf19` (`code`),
  UNIQUE INDEX `UQ_payroll_period` (`periodStart`, `periodEnd`),
  PRIMARY KEY (`id`)
) ENGINE = InnoDB;
