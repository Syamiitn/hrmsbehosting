CREATE TABLE `organization_designation_mapping` (
  `id` varchar(36) NOT NULL,
  `organizationId` varchar(36) NOT NULL,
  `designationId` varchar(36) NOT NULL,
  `order` int NULL,
  `metadata` json NULL,
  `createdByUserId` varchar(36) NULL,
  `isActive` tinyint NOT NULL DEFAULT 1,
  `createdAt` timestamp(6) NOT NULL DEFAULT CURRENT_TIMESTAMP(6),
  `updatedAt` timestamp(6) NOT NULL DEFAULT CURRENT_TIMESTAMP(6) ON UPDATE CURRENT_TIMESTAMP(6),
  INDEX `IDX_org_designation_order` (`order`),
  INDEX `IDX_org_designation_designationId` (`designationId`),
  INDEX `IDX_org_designation_orgId` (`organizationId`),
  UNIQUE INDEX `UQ_org_designation` (`organizationId`, `designationId`),
  PRIMARY KEY (`id`)
) ENGINE = InnoDB;
