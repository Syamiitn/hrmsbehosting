CREATE TABLE `separation_category` (
  `id` varchar(36) NOT NULL,
  `code` varchar(30) NOT NULL,
  `label` varchar(100) NOT NULL,
  `description` text NULL,
  `isActive` tinyint NOT NULL DEFAULT 1,
  `createdAt` timestamp(6) NOT NULL DEFAULT CURRENT_TIMESTAMP(6),
  `updatedAt` timestamp(6) NOT NULL DEFAULT CURRENT_TIMESTAMP(6) ON UPDATE CURRENT_TIMESTAMP(6),
  INDEX `IDX_category_isActive` (`isActive`),
  UNIQUE INDEX `UQ_separation_category_code` (`code`),
  PRIMARY KEY (`id`)
) ENGINE = InnoDB;
