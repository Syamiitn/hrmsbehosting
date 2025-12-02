CREATE TABLE `payroll_run_items` (
  `id` varchar(36) NOT NULL,
  `payrollRunId` char NOT NULL,
  `employeeId` char NOT NULL,
  `basicPay` decimal(14, 2) NOT NULL DEFAULT '0.00',
  `allowances` decimal(14, 2) NOT NULL DEFAULT '0.00',
  `deductions` decimal(14, 2) NOT NULL DEFAULT '0.00',
  `grossPay` decimal(14, 2) NOT NULL DEFAULT '0.00',
  `netPay` decimal(14, 2) NOT NULL DEFAULT '0.00',
  `status` enum('draft', 'processed', 'paid', 'canceled') NOT NULL DEFAULT 'draft',
  `notes` text NULL,
  `isActive` tinyint NOT NULL DEFAULT 1,
  `createdAt` timestamp(6) NOT NULL DEFAULT CURRENT_TIMESTAMP(6),
  `updatedAt` timestamp(6) NOT NULL DEFAULT CURRENT_TIMESTAMP(6) ON UPDATE CURRENT_TIMESTAMP(6),
  INDEX `IDX_payroll_item_employee` (`employeeId`),
  INDEX `IDX_payroll_item_run` (`payrollRunId`),
  UNIQUE INDEX `UQ_payroll_item_run_employee` (`payrollRunId`, `employeeId`),
  PRIMARY KEY (`id`)
) ENGINE = InnoDB;
