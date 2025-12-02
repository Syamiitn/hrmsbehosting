CREATE TABLE `organization_job_type_mapping` (
  `id` varchar(255) NOT NULL,
  `organizationId` varchar(36) NOT NULL,
  `jobTypeId` varchar(36) NOT NULL,
  `order` int NULL,
  `metadata` json NULL,
  `createdByUserId` varchar(36) NULL,
  `isActive` tinyint NOT NULL DEFAULT 1,
  `createdAt` timestamp(6) NOT NULL DEFAULT CURRENT_TIMESTAMP(6),
  `updatedAt` timestamp(6) NOT NULL DEFAULT CURRENT_TIMESTAMP(6) ON UPDATE CURRENT_TIMESTAMP(6),
  INDEX `IDX_org_job_type_order` (`order`),
  INDEX `IDX_org_job_type_jobTypeId` (`jobTypeId`),
  INDEX `IDX_org_job_type_orgId` (`organizationId`),
  UNIQUE INDEX `UQ_org_job_type` (`organizationId`, `jobTypeId`),
  PRIMARY KEY (`id`)
) ENGINE = InnoDB;
