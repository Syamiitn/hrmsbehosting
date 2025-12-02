CREATE TABLE `templates` (
  `id` varchar(36) NOT NULL,
  `name` varchar(160) NOT NULL,
  `code` varchar(60) NOT NULL,
  `category` enum('Email', 'SMS', 'OTP', 'Document', 'Other') NOT NULL,
  `format` enum('text', 'html', 'markdown') NOT NULL DEFAULT 'text',
  `content` text NOT NULL,
  `tags` json NULL,
  `requiredPlaceholders` json NULL,
  `ownerUserId` char NULL,
  `isActive` tinyint NOT NULL DEFAULT 1,
  `createdAt` timestamp(6) NOT NULL DEFAULT CURRENT_TIMESTAMP(6),
  `updatedAt` timestamp(6) NOT NULL DEFAULT CURRENT_TIMESTAMP(6) ON UPDATE CURRENT_TIMESTAMP(6),
  INDEX `IDX_template_isActive` (`isActive`),
  INDEX `IDX_template_owner` (`ownerUserId`),
  INDEX `IDX_template_category` (`category`),
  UNIQUE INDEX `UQ_template_code` (`code`),
  PRIMARY KEY (`id`)
) ENGINE = InnoDB;
