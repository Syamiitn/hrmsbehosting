CREATE TABLE `job_types` (
  `id` varchar(36) NOT NULL,
  `code` varchar(64) NOT NULL,
  `category` varchar(120) NOT NULL,
  `job_type` varchar(64) NOT NULL,
  `payroll_type` varchar(64) NOT NULL,
  `working_hours` int NOT NULL,
  `status` varchar(64) NOT NULL,
  `example` varchar(120) NOT NULL,
  `companies` varchar(255) NOT NULL,
  `benefits` text NULL,
  `country_rules` text NULL,
  `createdAt` timestamp(6) NOT NULL DEFAULT CURRENT_TIMESTAMP(6),
  `updatedAt` timestamp(6) NOT NULL DEFAULT CURRENT_TIMESTAMP(6) ON UPDATE CURRENT_TIMESTAMP(6),
  UNIQUE INDEX `IDX_adab756dd5da4fed0ec5dd8884` (`code`),
  PRIMARY KEY (`id`)
) ENGINE = InnoDB;
