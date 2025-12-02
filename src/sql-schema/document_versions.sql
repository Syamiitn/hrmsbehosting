CREATE TABLE `document_versions` (
  `id` varchar(36) NOT NULL,
  `documentId` varchar(36) NOT NULL,
  `version` int NOT NULL,
  `title` varchar(160) NOT NULL,
  `mimeType` varchar(120) NOT NULL,
  `size` bigint NOT NULL,
  `storageKey` varchar(512) NOT NULL,
  `checksum` varchar(64) NULL,
  `createdByUserId` char(36) NULL,
  `createdAt` timestamp(6) NOT NULL DEFAULT CURRENT_TIMESTAMP(6),
  INDEX `IDX_doc_version_createdAt` (`createdAt`),
  UNIQUE INDEX `UQ_doc_version` (`documentId`, `version`),
  PRIMARY KEY (`id`)
) ENGINE = InnoDB;
