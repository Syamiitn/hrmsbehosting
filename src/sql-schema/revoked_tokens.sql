CREATE TABLE `revoked_tokens` (
  `id` varchar(36) NOT NULL,
  `jti` varchar(255) NOT NULL,
  `userId` char(36) NOT NULL,
  `expiresAt` timestamp NOT NULL,
  `createdAt` timestamp(6) NOT NULL DEFAULT CURRENT_TIMESTAMP(6),
  INDEX `IDX_revoked_expiresAt` (`expiresAt`),
  UNIQUE INDEX `IDX_revoked_jti` (`jti`),
  PRIMARY KEY (`id`)
) ENGINE = InnoDB;
