CREATE TABLE `organization_department_mapping` (
  `id` varchar(36) NOT NULL,
  `organizationId` varchar(36) NOT NULL,
  `departmentId` varchar(36) NOT NULL,
  `order` int NULL,
  `metadata` json NULL,
  `createdByUserId` varchar(36) NULL,
  `isActive` tinyint NOT NULL DEFAULT 1,
  `createdAt` timestamp(6) NOT NULL DEFAULT CURRENT_TIMESTAMP(6),
  `updatedAt` timestamp(6) NOT NULL DEFAULT CURRENT_TIMESTAMP(6) ON UPDATE CURRENT_TIMESTAMP(6),
  INDEX `IDX_org_dept_order` (`order`),
  INDEX `IDX_org_dept_deptId` (`departmentId`),
  INDEX `IDX_org_dept_orgId` (`organizationId`),
  UNIQUE INDEX `UQ_org_dept` (`organizationId`, `departmentId`),
  PRIMARY KEY (`id`)
) ENGINE = InnoDB;
