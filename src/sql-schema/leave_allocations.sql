CREATE TABLE `leave_allocations` (
  `id` varchar(36) NOT NULL,
  `employeeId` char NOT NULL,
  `leaveTypeId` char NOT NULL,
  `year` int UNSIGNED NOT NULL,
  `allocatedDays` decimal(5, 2) NOT NULL,
  `referenceCode` varchar(40) NULL,
  `reason` text NULL,
  `allocatedBy` int UNSIGNED NULL,
  `isActive` tinyint NOT NULL DEFAULT 1,
  `createdAt` timestamp(6) NOT NULL DEFAULT CURRENT_TIMESTAMP(6),
  `updatedAt` timestamp(6) NOT NULL DEFAULT CURRENT_TIMESTAMP(6) ON UPDATE CURRENT_TIMESTAMP(6),
  INDEX `IDX_leave_alloc_year` (`year`),
  INDEX `IDX_leave_alloc_type` (`leaveTypeId`),
  INDEX `IDX_leave_alloc_employee` (`employeeId`),
  PRIMARY KEY (`id`)
) ENGINE = InnoDB;
