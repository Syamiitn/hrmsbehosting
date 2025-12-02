CREATE TABLE `assets` (
  `id` varchar(36) NOT NULL,
  `name` varchar(120) NOT NULL,
  `assetTag` varchar(64) NOT NULL,
  `category` varchar(80) NOT NULL,
  `status` enum('available', 'assigned', 'maintenance', 'retired') NOT NULL DEFAULT 'available',
  `serialNumber` varchar(120) NULL,
  `purchaseDate` date NULL,
  `purchaseCost` decimal(12, 2) NULL,
  `location` varchar(120) NULL,
  `vendor` varchar(120) NULL,
  `notes` text NULL,
  `isActive` tinyint NOT NULL DEFAULT 1,
  `createdAt` timestamp(6) NOT NULL DEFAULT CURRENT_TIMESTAMP(6),
  `updatedAt` timestamp(6) NOT NULL DEFAULT CURRENT_TIMESTAMP(6) ON UPDATE CURRENT_TIMESTAMP(6),
  UNIQUE INDEX `IDX_d0a2cd54d0988d03e130fad0c0` (`assetTag`),
  UNIQUE INDEX `IDX_6d1ff17a763abe352afe92921d` (`serialNumber`),
  PRIMARY KEY (`id`)
) ENGINE = InnoDB;
