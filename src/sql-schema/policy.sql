CREATE TABLE `policy` (
  `id` varchar(36) NOT NULL,
  `policyCode` varchar(40) NOT NULL,
  `title` varchar(160) NOT NULL,
  `description` text NULL,
  `category` enum(
    'Leave',
    'Conduct',
    'Security',
    'IT',
    'Compliance',
    'Other'
  ) NOT NULL,
  `documentUrl` text NULL,
  `version` varchar(20) NOT NULL DEFAULT 'v1.0',
  `effectiveFrom` date NULL,
  `effectiveTo` date NULL,
  `isMandatory` tinyint NOT NULL DEFAULT 1,
  `isActive` tinyint NOT NULL DEFAULT 1,
  `visibleToRoles` json NULL,
  `createdByUserId` varchar(255) NULL,
  `createdAt` timestamp(6) NOT NULL DEFAULT CURRENT_TIMESTAMP(6),
  `updatedAt` timestamp(6) NOT NULL DEFAULT CURRENT_TIMESTAMP(6) ON UPDATE CURRENT_TIMESTAMP(6),
  INDEX `IDX_policy_isActive` (`isActive`),
  INDEX `IDX_policy_isMandatory` (`isMandatory`),
  INDEX `IDX_policy_category` (`category`),
  UNIQUE INDEX `IDX_7903f772a68fa561f677dc6ce2` (`policyCode`),
  PRIMARY KEY (`id`)
) ENGINE = InnoDB;
