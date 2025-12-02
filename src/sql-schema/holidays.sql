CREATE TABLE `holidays` (
  `id` varchar(36) NOT NULL,
  `name` varchar(120) NOT NULL,
  `date` date NOT NULL,
  `type` enum(
    'public',
    'company',
    'optional',
    'bank',
    'national',
    'regional'
  ) NOT NULL DEFAULT 'public',
  `isRecurring` tinyint NOT NULL DEFAULT 0,
  `country` varchar(120) NULL,
  `state` varchar(120) NULL,
  `city` varchar(120) NULL,
  `description` text NULL,
  `isActive` tinyint NOT NULL DEFAULT 1,
  `createdAt` timestamp(6) NOT NULL DEFAULT CURRENT_TIMESTAMP(6),
  `updatedAt` timestamp(6) NOT NULL DEFAULT CURRENT_TIMESTAMP(6) ON UPDATE CURRENT_TIMESTAMP(6),
  INDEX `IDX_holiday_country` (`country`),
  INDEX `IDX_holiday_type` (`type`),
  INDEX `IDX_holiday_date` (`date`),
  UNIQUE INDEX `UQ_holiday_date_name` (`date`, `name`),
  PRIMARY KEY (`id`)
) ENGINE = InnoDB;
