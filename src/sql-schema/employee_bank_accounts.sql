CREATE TABLE `employee_bank_accounts` (
  `id` varchar(36) NOT NULL,
  `accountHolderName` varchar(120) NOT NULL,
  `bankName` varchar(120) NOT NULL,
  `branchName` varchar(120) NULL,
  `accountNumber` varchar(34) NOT NULL,
  `accountType` enum('savings', 'current', 'checking', 'salary') NOT NULL DEFAULT 'savings',
  `swiftCode` varchar(11) NULL,
  `ifsc` varchar(11) NULL,
  `isPrimary` tinyint NOT NULL DEFAULT 0,
  `isActive` tinyint NOT NULL DEFAULT 1,
  `createdAt` timestamp(6) NOT NULL DEFAULT CURRENT_TIMESTAMP(6),
  `updatedAt` timestamp(6) NOT NULL DEFAULT CURRENT_TIMESTAMP(6) ON UPDATE CURRENT_TIMESTAMP(6),
  `employeeId` varchar(36) NULL,
  UNIQUE INDEX `UQ_employee_account_per_employee` (`accountNumber`),
  PRIMARY KEY (`id`)
) ENGINE = InnoDB;
