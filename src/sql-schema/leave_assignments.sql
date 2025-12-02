CREATE TABLE `leave_assignments` (
  `id` varchar(36) NOT NULL,
  `employeeId` char NOT NULL,
  `leaveTypeId` char NOT NULL,
  `periodStart` date NOT NULL,
  `periodEnd` date NOT NULL,
  `openingBalance` decimal(5, 2) NOT NULL DEFAULT '0.00',
  `allocated` decimal(5, 2) NOT NULL DEFAULT '0.00',
  `used` decimal(5, 2) NOT NULL DEFAULT '0.00',
  `carriedForward` decimal(5, 2) NOT NULL DEFAULT '0.00',
  `balance` decimal(5, 2) NOT NULL DEFAULT '0.00',
  `notes` text NULL,
  `isActive` tinyint NOT NULL DEFAULT 1,
  `createdAt` timestamp(6) NOT NULL DEFAULT CURRENT_TIMESTAMP(6),
  `updatedAt` timestamp(6) NOT NULL DEFAULT CURRENT_TIMESTAMP(6) ON UPDATE CURRENT_TIMESTAMP(6),
  INDEX `IDX_leave_assignment_start` (`periodStart`),
  INDEX `IDX_leave_assignment_type` (`leaveTypeId`),
  INDEX `IDX_leave_assignment_employee` (`employeeId`),
  UNIQUE INDEX `UQ_leave_assignment_period` (
    `employeeId`,
    `leaveTypeId`,
    `periodStart`,
    `periodEnd`
  ),
  PRIMARY KEY (`id`)
) ENGINE = InnoDB;
