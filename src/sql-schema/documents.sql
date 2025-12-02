CREATE TABLE `documents` (
  `id` varchar(36) NOT NULL,
  `title` varchar(160) NOT NULL,
  `docCategory` varchar(160) NOT NULL,
  `mimeType` varchar(120) NOT NULL,
  `size` bigint NOT NULL,
  `ownerUserId` char(36) NULL,
  `storageProvider` enum('local', 's3') NOT NULL DEFAULT 'local',
  `currentVersion` int NOT NULL DEFAULT '1',
  `isActive` tinyint NOT NULL DEFAULT 1,
  `createdAt` timestamp(6) NOT NULL DEFAULT CURRENT_TIMESTAMP(6),
  `updatedAt` timestamp(6) NOT NULL DEFAULT CURRENT_TIMESTAMP(6) ON UPDATE CURRENT_TIMESTAMP(6),
  `status` enum('pending', 'approved', 'rejected') NOT NULL DEFAULT 'pending',
  `employeeId` varchar(36) NULL,
  INDEX `IDX_doc_isActive` (`isActive`),
  INDEX `IDX_doc_owner` (`ownerUserId`),
  PRIMARY KEY (`id`)
) ENGINE = InnoDB;
