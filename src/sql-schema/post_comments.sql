CREATE TABLE `post_comments` (
  `id` varchar(36) NOT NULL,
  `postId` varchar(36) NOT NULL,
  `userId` char NOT NULL,
  `content` text NOT NULL,
  `isActive` tinyint NOT NULL DEFAULT 1,
  `createdAt` timestamp(6) NOT NULL DEFAULT CURRENT_TIMESTAMP(6),
  INDEX `IDX_post_comment_userId` (`userId`),
  INDEX `IDX_post_comment_postId` (`postId`),
  PRIMARY KEY (`id`)
) ENGINE = InnoDB;
