CREATE TABLE `separation_reason` (
  `id` varchar(36) NOT NULL,
  `name` varchar(160) NOT NULL,
  `description` text NULL,
  `isActive` tinyint NOT NULL DEFAULT 1,
  `tenantId` char(36) NULL,
  `createdAt` timestamp(6) NOT NULL DEFAULT CURRENT_TIMESTAMP(6),
  `updatedAt` timestamp(6) NOT NULL DEFAULT CURRENT_TIMESTAMP(6) ON UPDATE CURRENT_TIMESTAMP(6),
  INDEX `IDX_separation_reason_tenantId` (`tenantId`),
  INDEX `IDX_separation_reason_isActive` (`isActive`),
  UNIQUE INDEX `UQ_separation_reason_name` (`name`),
  PRIMARY KEY (`id`)
) ENGINE = InnoDB;
