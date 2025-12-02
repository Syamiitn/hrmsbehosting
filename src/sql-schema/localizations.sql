CREATE TABLE `localizations` (
  `id` varchar(36) NOT NULL,
  `country` varchar(120) NOT NULL,
  `currency` varchar(160) NOT NULL,
  `date_format` varchar(32) NOT NULL,
  `shift_template` varchar(160) NOT NULL,
  `timezone` varchar(64) NOT NULL,
  `createdAt` timestamp(6) NOT NULL DEFAULT CURRENT_TIMESTAMP(6),
  `updatedAt` timestamp(6) NOT NULL DEFAULT CURRENT_TIMESTAMP(6) ON UPDATE CURRENT_TIMESTAMP(6),
  UNIQUE INDEX `IDX_e7b27cc3ad185ad841936bf9c2` (`country`),
  PRIMARY KEY (`id`)
) ENGINE = InnoDB;
