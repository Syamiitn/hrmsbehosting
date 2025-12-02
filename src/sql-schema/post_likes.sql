CREATE TABLE `post_likes` (
  `id` varchar(36) NOT NULL,
  `postId` varchar(36) NOT NULL,
  `userId` char NOT NULL,
  `createdAt` timestamp(6) NOT NULL DEFAULT CURRENT_TIMESTAMP(6),
  INDEX `IDX_post_like_userId` (`userId`),
  INDEX `IDX_post_like_postId` (`postId`),
  UNIQUE INDEX `UQ_post_like` (`postId`, `userId`),
  PRIMARY KEY (`id`)
) ENGINE = InnoDB;
