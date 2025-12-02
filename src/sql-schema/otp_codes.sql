CREATE TABLE `otp_codes` (
  `id` varchar(36) NOT NULL,
  `userId` varchar(36) NULL,
  `channel` enum('email', 'sms', 'all') NOT NULL,
  `destination` varchar(160) NOT NULL,
  `codeHash` varchar(255) NOT NULL,
  `purpose` enum('login', 'enable_2fa', 'reset_password') NOT NULL,
  `expiresAt` timestamp NOT NULL,
  `consumedAt` timestamp NULL,
  `attempts` int NOT NULL DEFAULT '0',
  `createdAt` timestamp(6) NOT NULL DEFAULT CURRENT_TIMESTAMP(6),
  `updatedAt` timestamp(6) NOT NULL DEFAULT CURRENT_TIMESTAMP(6) ON UPDATE CURRENT_TIMESTAMP(6),
  INDEX `IDX_otp_expiresAt` (`expiresAt`),
  INDEX `IDX_otp_purpose` (`purpose`),
  INDEX `IDX_otp_userId` (`userId`),
  PRIMARY KEY (`id`)
) ENGINE = InnoDB;
