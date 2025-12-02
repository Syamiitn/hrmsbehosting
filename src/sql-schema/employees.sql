CREATE TABLE `employees` (
  `id` varchar(36) NOT NULL,
  `employeeCode` varchar(40) NOT NULL,
  `sequenceNumber` int NOT NULL,
  `employmentType` enum('full_time', 'part_time', 'contract', 'intern') NOT NULL DEFAULT 'full_time',
  `status` enum(
    'active',
    'inactive',
    'terminated',
    'on_leave',
    'probation',
    'resigned'
  ) NOT NULL DEFAULT 'active',
  `hireDate` date NOT NULL,
  `exitDate` date NULL,
  `isCustom` tinyint NOT NULL DEFAULT 0,
  `isActive` tinyint NOT NULL DEFAULT 1,
  `onboardingStatus` enum('PENDING', 'PARTIAL', 'COMPLETED') NOT NULL DEFAULT 'PENDING',
  `legalEntityId` char(36) NULL,
  `bussinessUnitId` char(36) NULL,
  `createdAt` timestamp(6) NOT NULL DEFAULT CURRENT_TIMESTAMP(6),
  `updatedAt` timestamp(6) NOT NULL DEFAULT CURRENT_TIMESTAMP(6) ON UPDATE CURRENT_TIMESTAMP(6),
  UNIQUE INDEX `UQ_employee_sequenceNumber` (`sequenceNumber`),
  INDEX `IDX_employee_status` (`status`),
  UNIQUE INDEX `IDX_e3d0372d1ebe64cf827743666c` (`employeeCode`),
  UNIQUE INDEX `IDX_b77b08ac1a8fef7e1457f003e6` (`sequenceNumber`),
  UNIQUE INDEX `UQ_employee_code` (`employeeCode`),
  PRIMARY KEY (`id`)
) ENGINE = InnoDB;
