CREATE TABLE `employee_documents` (
  `id` varchar(36) NOT NULL,
  `employeeId` char NOT NULL,
  `title` varchar(160) NOT NULL,
  `type` enum(
    'id',
    'contract',
    'certificate',
    'policy',
    'other'
  ) NOT NULL DEFAULT 'other',
  `fileName` varchar(255) NOT NULL,
  `filePath` varchar(500) NOT NULL,
  `mimeType` varchar(127) NOT NULL,
  `size` int UNSIGNED NOT NULL DEFAULT '0',
  `issueDate` date NULL,
  `expiryDate` date NULL,
  `isVerified` tinyint NOT NULL DEFAULT 0,
  `isActive` tinyint NOT NULL DEFAULT 1,
  `notes` text NULL,
  `createdAt` timestamp(6) NOT NULL DEFAULT CURRENT_TIMESTAMP(6),
  `updatedAt` timestamp(6) NOT NULL DEFAULT CURRENT_TIMESTAMP(6) ON UPDATE CURRENT_TIMESTAMP(6),
  INDEX `IDX_emp_doc_type` (`type`),
  INDEX `IDX_emp_doc_employeeId` (`employeeId`),
  UNIQUE INDEX `UQ_employee_document_title_per_employee` (`employeeId`, `title`),
  PRIMARY KEY (`id`)
) ENGINE = InnoDB;
