CREATE TABLE `leave_balances` (
  `id` varchar(36) NOT NULL,
  `totalDays` int NOT NULL DEFAULT '0',
  `usedDays` int NOT NULL DEFAULT '0',
  `carryForward` int NULL,
  `updatedAt` datetime(6) NOT NULL DEFAULT CURRENT_TIMESTAMP(6) ON UPDATE CURRENT_TIMESTAMP(6),
  `employeeId` varchar(36) NOT NULL,
  `leaveTypeId` varchar(36) NOT NULL,
  UNIQUE INDEX `IDX_23422bcc31012562335450c373` (`employeeId`, `leaveTypeId`),
  PRIMARY KEY (`id`)
) ENGINE = InnoDB;
