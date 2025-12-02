CREATE TABLE `post_views` (
  `id` varchar(36) NOT NULL,
  `postId` char(36) NOT NULL,
  `userId` char NOT NULL,
  `createdAt` timestamp(6) NOT NULL DEFAULT CURRENT_TIMESTAMP(6),
  INDEX `IDX_post_view_userId` (`userId`),
  INDEX `IDX_post_view_postId` (`postId`),
  UNIQUE INDEX `UQ_post_view` (`postId`, `userId`),
  PRIMARY KEY (`id`)
) ENGINE = InnoDB;
