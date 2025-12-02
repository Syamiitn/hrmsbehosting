-- Begin _misc.sql
DROP TABLE IF EXISTS `_misc`;

ALTER TABLE `separation_task`
ADD CONSTRAINT `FK_f9af09837599cb64b4f571855a9` FOREIGN KEY (`separationId`) REFERENCES `separation` (`id`) ON DELETE CASCADE ON UPDATE NO ACTION;

ALTER TABLE `post_comments`
ADD CONSTRAINT `FK_ac65d744abc05279aee0b290857` FOREIGN KEY (`postId`) REFERENCES `posts` (`id`) ON DELETE CASCADE ON UPDATE NO ACTION;

ALTER TABLE `post_likes`
ADD CONSTRAINT `FK_6999d13aca25e33515210abaf16` FOREIGN KEY (`postId`) REFERENCES `posts` (`id`) ON DELETE CASCADE ON UPDATE NO ACTION;

ALTER TABLE `employee_personal_details`
ADD CONSTRAINT `FK_84b2c14a8416a587825facafb6f` FOREIGN KEY (`employeeId`) REFERENCES `employees` (`id`) ON DELETE NO ACTION ON UPDATE NO ACTION;

ALTER TABLE `employee_job_details`
ADD CONSTRAINT `FK_2d7017d642726ff8a1c60b02392` FOREIGN KEY (`employeeId`) REFERENCES `employees` (`id`) ON DELETE NO ACTION ON UPDATE NO ACTION;

ALTER TABLE `employee_salary_details`
ADD CONSTRAINT `FK_836f34612f6e064b785279cacb4` FOREIGN KEY (`employeeId`) REFERENCES `employees` (`id`) ON DELETE NO ACTION ON UPDATE NO ACTION;

ALTER TABLE `employee_bank_accounts`
ADD CONSTRAINT `FK_606db08bf6b68dedd9a998b3fb2` FOREIGN KEY (`employeeId`) REFERENCES `employees` (`id`) ON DELETE NO ACTION ON UPDATE NO ACTION;

ALTER TABLE `document_versions`
ADD CONSTRAINT `FK_4ea14bf55da75a8c3997e745a28` FOREIGN KEY (`documentId`) REFERENCES `documents` (`id`) ON DELETE CASCADE ON UPDATE NO ACTION;

ALTER TABLE `documents`
ADD CONSTRAINT `FK_8424ae83e09a5d8105c418086b3` FOREIGN KEY (`employeeId`) REFERENCES `employees` (`id`) ON DELETE NO ACTION ON UPDATE NO ACTION;

ALTER TABLE `leave_requests`
ADD CONSTRAINT `FK_4eda1468756ca831495e308e407` FOREIGN KEY (`employeeId`) REFERENCES `employees` (`id`) ON DELETE NO ACTION ON UPDATE NO ACTION;

ALTER TABLE `leave_balances`
ADD CONSTRAINT `FK_1e0df1791c9344d4bdde694be60` FOREIGN KEY (`employeeId`) REFERENCES `employees` (`id`) ON DELETE NO ACTION ON UPDATE NO ACTION;

ALTER TABLE `leave_balances`
ADD CONSTRAINT `FK_98f067848742e213d1a55445379` FOREIGN KEY (`leaveTypeId`) REFERENCES `leave_types` (`id`) ON DELETE NO ACTION ON UPDATE NO ACTION;

ALTER TABLE `users`
ADD CONSTRAINT `FK_a7191f881489123fab6c8e52738` FOREIGN KEY (`employeeId`) REFERENCES `employees` (`id`) ON DELETE NO ACTION ON UPDATE NO ACTION;

ALTER TABLE `otp_codes`
ADD CONSTRAINT `FK_51f6c167908c125bef1f18fe7bc` FOREIGN KEY (`userId`) REFERENCES `users` (`id`) ON DELETE CASCADE ON UPDATE NO ACTION;

ALTER TABLE `policy`
ADD CONSTRAINT `FK_1ad9b53ba16b74e55eb069e6ffb` FOREIGN KEY (`createdByUserId`) REFERENCES `users` (`id`) ON DELETE SET NULL ON UPDATE NO ACTION;

ALTER TABLE `organization`
ADD CONSTRAINT `FK_2019056e94321fa9f966d0d89e1` FOREIGN KEY (`groupId`) REFERENCES `organization` (`id`) ON DELETE SET NULL ON UPDATE NO ACTION;

ALTER TABLE `organization`
ADD CONSTRAINT `FK_c9b171391d920c279fae8a1bf26` FOREIGN KEY (`createdByUserId`) REFERENCES `users` (`id`) ON DELETE SET NULL ON UPDATE NO ACTION;

ALTER TABLE `organization_settings`
ADD CONSTRAINT `FK_c47b2784f7ab57d9ffbb6c83bb9` FOREIGN KEY (`organizationId`) REFERENCES `organization` (`id`) ON DELETE CASCADE ON UPDATE NO ACTION;

ALTER TABLE `organization_settings`
ADD CONSTRAINT `FK_cc8ff8a8c7543e9e8704fc4c818` FOREIGN KEY (`updatedByUserId`) REFERENCES `users` (`id`) ON DELETE SET NULL ON UPDATE NO ACTION;

ALTER TABLE `organization_shift_mapping`
ADD CONSTRAINT `FK_04a55bf8ab4b4d7a8a80db862b8` FOREIGN KEY (`organizationId`) REFERENCES `organization` (`id`) ON DELETE CASCADE ON UPDATE NO ACTION;

ALTER TABLE `organization_shift_mapping`
ADD CONSTRAINT `FK_d8fcaa47b7098ad129c6e472caf` FOREIGN KEY (`shiftId`) REFERENCES `shifts` (`id`) ON DELETE CASCADE ON UPDATE NO ACTION;

ALTER TABLE `organization_shift_mapping`
ADD CONSTRAINT `FK_461e364be177f710a8ec879d53a` FOREIGN KEY (`createdByUserId`) REFERENCES `users` (`id`) ON DELETE SET NULL ON UPDATE NO ACTION;

ALTER TABLE `organization_policy_mapping`
ADD CONSTRAINT `FK_654a5c1f4d40001c9059c776d7c` FOREIGN KEY (`organizationId`) REFERENCES `organization` (`id`) ON DELETE CASCADE ON UPDATE NO ACTION;

ALTER TABLE `organization_policy_mapping`
ADD CONSTRAINT `FK_af66617b4f4e53cbec10e0e771b` FOREIGN KEY (`policyId`) REFERENCES `policy` (`id`) ON DELETE CASCADE ON UPDATE NO ACTION;

ALTER TABLE `organization_policy_mapping`
ADD CONSTRAINT `FK_eb627a4288384639645bec05c0f` FOREIGN KEY (`createdByUserId`) REFERENCES `users` (`id`) ON DELETE SET NULL ON UPDATE NO ACTION;

ALTER TABLE `organization_localization_mapping`
ADD CONSTRAINT `FK_4ad98e047f2ba0abb0b6be15469` FOREIGN KEY (`organizationId`) REFERENCES `organization` (`id`) ON DELETE CASCADE ON UPDATE NO ACTION;

ALTER TABLE `organization_localization_mapping`
ADD CONSTRAINT `FK_bc74158f0c1d66d8a080772d765` FOREIGN KEY (`localizationId`) REFERENCES `localizations` (`id`) ON DELETE CASCADE ON UPDATE NO ACTION;

ALTER TABLE `organization_localization_mapping`
ADD CONSTRAINT `FK_d58e30ab2770699dcae65e15ad8` FOREIGN KEY (`createdByUserId`) REFERENCES `users` (`id`) ON DELETE SET NULL ON UPDATE NO ACTION;

ALTER TABLE `organization_job_type_mapping`
ADD CONSTRAINT `FK_92108e703d06422f400c8f41501` FOREIGN KEY (`organizationId`) REFERENCES `organization` (`id`) ON DELETE CASCADE ON UPDATE NO ACTION;

ALTER TABLE `organization_job_type_mapping`
ADD CONSTRAINT `FK_9a1c980a17d9835c5bb5b67df4a` FOREIGN KEY (`jobTypeId`) REFERENCES `job_types` (`id`) ON DELETE CASCADE ON UPDATE NO ACTION;

ALTER TABLE `organization_job_type_mapping`
ADD CONSTRAINT `FK_2337aedfd4517f8c4577fbbcaa4` FOREIGN KEY (`createdByUserId`) REFERENCES `users` (`id`) ON DELETE SET NULL ON UPDATE NO ACTION;

ALTER TABLE `organization_holiday_mapping`
ADD CONSTRAINT `FK_c9ef6b1babd7055d5a3c21689fe` FOREIGN KEY (`organizationId`) REFERENCES `organization` (`id`) ON DELETE CASCADE ON UPDATE NO ACTION;

ALTER TABLE `organization_holiday_mapping`
ADD CONSTRAINT `FK_2b91a118ac9bf0e4932f8408f14` FOREIGN KEY (`holidayId`) REFERENCES `holidays` (`id`) ON DELETE CASCADE ON UPDATE NO ACTION;

ALTER TABLE `organization_holiday_mapping`
ADD CONSTRAINT `FK_5e8ae430af2ebdc717208d62c32` FOREIGN KEY (`createdByUserId`) REFERENCES `users` (`id`) ON DELETE SET NULL ON UPDATE NO ACTION;

ALTER TABLE `organization_designation_mapping`
ADD CONSTRAINT `FK_49193ab87e9258d714bbdfb74ad` FOREIGN KEY (`organizationId`) REFERENCES `organization` (`id`) ON DELETE CASCADE ON UPDATE NO ACTION;

ALTER TABLE `organization_designation_mapping`
ADD CONSTRAINT `FK_f8426fee1178bf8929666fe538a` FOREIGN KEY (`designationId`) REFERENCES `designations` (`id`) ON DELETE CASCADE ON UPDATE NO ACTION;

ALTER TABLE `organization_designation_mapping`
ADD CONSTRAINT `FK_3cfd5bb344b209b9732d392b2dc` FOREIGN KEY (`createdByUserId`) REFERENCES `users` (`id`) ON DELETE SET NULL ON UPDATE NO ACTION;

ALTER TABLE `organization_department_mapping`
ADD CONSTRAINT `FK_c4e8313788fa5ecd24a54f4c643` FOREIGN KEY (`organizationId`) REFERENCES `organization` (`id`) ON DELETE CASCADE ON UPDATE NO ACTION;

ALTER TABLE `organization_department_mapping`
ADD CONSTRAINT `FK_1f88a5aa804e9baf3e1ef1c530a` FOREIGN KEY (`departmentId`) REFERENCES `department` (`id`) ON DELETE CASCADE ON UPDATE NO ACTION;

ALTER TABLE `organization_department_mapping`
ADD CONSTRAINT `FK_9cca6e057327cb2730f053b21e1` FOREIGN KEY (`createdByUserId`) REFERENCES `users` (`id`) ON DELETE SET NULL ON UPDATE NO ACTION;

-- End _misc.sql

-- Begin asset_assignments.sql
DROP TABLE IF EXISTS `asset_assignments`;

CREATE TABLE `asset_assignments` (
  `id` varchar(36) NOT NULL,
  `assetId` char NOT NULL,
  `employeeId` char NOT NULL,
  `assignedAt` timestamp NOT NULL DEFAULT CURRENT_TIMESTAMP,
  `dueDate` date NULL,
  `returnedAt` timestamp NULL,
  `status` enum(
    'active',
    'returned',
    'overdue',
    'lost',
    'damaged'
  ) NOT NULL DEFAULT 'active',
  `conditionOnAssign` varchar(120) NULL,
  `conditionOnReturn` varchar(120) NULL,
  `notes` text NULL,
  `isActive` tinyint NOT NULL DEFAULT 1,
  `createdAt` timestamp(6) NOT NULL DEFAULT CURRENT_TIMESTAMP(6),
  `updatedAt` timestamp(6) NOT NULL DEFAULT CURRENT_TIMESTAMP(6) ON UPDATE CURRENT_TIMESTAMP(6),
  INDEX `IDX_asset_assignment_employeeId` (`employeeId`),
  INDEX `IDX_asset_assignment_assetId` (`assetId`),
  PRIMARY KEY (`id`)
) ENGINE = InnoDB;

-- End asset_assignments.sql

-- Begin assets.sql
DROP TABLE IF EXISTS `assets`;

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

-- End assets.sql

-- Begin attendance_days.sql
DROP TABLE IF EXISTS `attendance_days`;

CREATE TABLE `attendance_days` (
  `id` varchar(36) NOT NULL,
  `employeeId` char NOT NULL,
  `date` date NOT NULL,
  `status` enum(
    'present',
    'absent',
    'half_day',
    'leave',
    'holiday',
    'wfh'
  ) NOT NULL DEFAULT 'present',
  `checkInTime` time NULL,
  `checkOutTime` time NULL,
  `workedMinutes` int NOT NULL DEFAULT '0',
  `overtimeMinutes` int NOT NULL DEFAULT '0',
  `lateMinutes` int NOT NULL DEFAULT '0',
  `earlyLeaveMinutes` int NOT NULL DEFAULT '0',
  `isApproved` tinyint NOT NULL DEFAULT 0,
  `approvedBy` int NULL,
  `remarks` text NULL,
  `isActive` tinyint NOT NULL DEFAULT 1,
  `createdAt` timestamp(6) NOT NULL DEFAULT CURRENT_TIMESTAMP(6),
  `updatedAt` timestamp(6) NOT NULL DEFAULT CURRENT_TIMESTAMP(6) ON UPDATE CURRENT_TIMESTAMP(6),
  INDEX `IDX_attendance_status` (`status`),
  INDEX `IDX_attendance_date` (`date`),
  INDEX `IDX_attendance_employee` (`employeeId`),
  UNIQUE INDEX `UQ_attendance_employee_date` (`employeeId`, `date`),
  PRIMARY KEY (`id`)
) ENGINE = InnoDB;

-- End attendance_days.sql

-- Begin attendance_time_entries.sql
DROP TABLE IF EXISTS `attendance_time_entries`;

CREATE TABLE `attendance_time_entries` (
  `id` varchar(36) NOT NULL,
  `employeeId` char NOT NULL,
  `date` date NOT NULL,
  `startTime` time NOT NULL,
  `endTime` time NOT NULL,
  `durationMinutes` int NOT NULL DEFAULT '0',
  `type` enum('work', 'break', 'overtime') NOT NULL DEFAULT 'work',
  `source` enum('manual', 'system') NOT NULL DEFAULT 'manual',
  `isApproved` tinyint NOT NULL DEFAULT 0,
  `approvedBy` char NULL,
  `notes` text NULL,
  `isActive` tinyint NOT NULL DEFAULT 1,
  `createdAt` timestamp(6) NOT NULL DEFAULT CURRENT_TIMESTAMP(6),
  `updatedAt` timestamp(6) NOT NULL DEFAULT CURRENT_TIMESTAMP(6) ON UPDATE CURRENT_TIMESTAMP(6),
  INDEX `IDX_time_entry_type` (`type`),
  INDEX `IDX_time_entry_date` (`date`),
  INDEX `IDX_time_entry_employee` (`employeeId`),
  PRIMARY KEY (`id`)
) ENGINE = InnoDB;

-- End attendance_time_entries.sql

-- Begin audit_logs.sql
DROP TABLE IF EXISTS `audit_logs`;

CREATE TABLE `audit_logs` (
  `id` varchar(36) NOT NULL,
  `actorId` char NULL,
  `actorType` varchar(60) NULL,
  `action` varchar(80) NOT NULL,
  `entityName` varchar(120) NOT NULL,
  `entityId` varchar(64) NOT NULL,
  `changes` json NULL,
  `metadata` json NULL,
  `ipAddress` varchar(45) NULL,
  `userAgent` varchar(255) NULL,
  `message` text NULL,
  `isSuccess` tinyint NOT NULL DEFAULT 1,
  `isActive` tinyint NOT NULL DEFAULT 1,
  `createdAt` timestamp(6) NOT NULL DEFAULT CURRENT_TIMESTAMP(6),
  `updatedAt` timestamp(6) NOT NULL DEFAULT CURRENT_TIMESTAMP(6) ON UPDATE CURRENT_TIMESTAMP(6),
  INDEX `IDX_audit_createdAt` (`createdAt`),
  INDEX `IDX_audit_action` (`action`),
  INDEX `IDX_audit_actor` (`actorId`),
  INDEX `IDX_audit_entity` (`entityName`, `entityId`),
  PRIMARY KEY (`id`)
) ENGINE = InnoDB;

-- End audit_logs.sql

-- Begin calendars.sql
DROP TABLE IF EXISTS `calendars`;

CREATE TABLE `calendars` (
  `id` varchar(36) NOT NULL,
  `name` varchar(160) NOT NULL,
  `code` varchar(40) NULL,
  `description` text NULL,
  `timezone` varchar(64) NOT NULL,
  `country` varchar(3) NULL,
  `region` varchar(120) NULL,
  `effectiveFrom` date NOT NULL,
  `effectiveTo` date NULL,
  `isDefault` tinyint NOT NULL DEFAULT 0,
  `isActive` tinyint NOT NULL DEFAULT 1,
  `createdAt` timestamp(6) NOT NULL DEFAULT CURRENT_TIMESTAMP(6),
  `updatedAt` timestamp(6) NOT NULL DEFAULT CURRENT_TIMESTAMP(6) ON UPDATE CURRENT_TIMESTAMP(6),
  INDEX `IDX_calendar_effectiveFrom` (`effectiveFrom`),
  INDEX `IDX_calendar_country` (`country`),
  INDEX `IDX_calendar_timezone` (`timezone`),
  INDEX `IDX_calendar_isActive` (`isActive`),
  UNIQUE INDEX `IDX_e407cfa47f8ac5a0970fd4579b` (`code`),
  UNIQUE INDEX `UQ_calendar_code` (`code`),
  UNIQUE INDEX `UQ_calendar_name` (`name`),
  PRIMARY KEY (`id`)
) ENGINE = InnoDB;

-- End calendars.sql

-- Begin categories.sql
DROP TABLE IF EXISTS `categories`;

CREATE TABLE `categories` (
  `id` varchar(36) NOT NULL,
  `name` varchar(150) NOT NULL,
  `description` text NULL,
  `isActive` tinyint NOT NULL DEFAULT 1,
  `createdAt` timestamp(6) NOT NULL DEFAULT CURRENT_TIMESTAMP(6),
  `updatedAt` timestamp(6) NOT NULL DEFAULT CURRENT_TIMESTAMP(6) ON UPDATE CURRENT_TIMESTAMP(6),
  UNIQUE INDEX `IDX_8b0be371d28245da6e4f4b6187` (`name`),
  PRIMARY KEY (`id`)
) ENGINE = InnoDB;

-- End categories.sql

-- Begin department.sql
DROP TABLE IF EXISTS `department`;

CREATE TABLE `department` (
  `id` varchar(36) NOT NULL,
  `name` varchar(400) NOT NULL,
  `code` varchar(400) NOT NULL,
  `description` varchar(255) NULL,
  `companies` json NULL,
  `isActive` tinyint NOT NULL DEFAULT 1,
  `createdAt` timestamp(6) NOT NULL DEFAULT CURRENT_TIMESTAMP(6),
  `updatedAt` timestamp(6) NOT NULL DEFAULT CURRENT_TIMESTAMP(6) ON UPDATE CURRENT_TIMESTAMP(6),
  PRIMARY KEY (`id`)
) ENGINE = InnoDB;

-- End department.sql

-- Begin designations.sql
DROP TABLE IF EXISTS `designations`;

CREATE TABLE `designations` (
  `id` varchar(36) NOT NULL,
  `name` varchar(120) NOT NULL,
  `code` varchar(40) NULL,
  `description` text NULL,
  `companies` json NULL,
  `level` int NOT NULL DEFAULT '1',
  `departmentId` varchar(50) NULL,
  `isManagerial` tinyint NOT NULL DEFAULT 0,
  `isActive` tinyint NOT NULL DEFAULT 1,
  `createdAt` timestamp(6) NOT NULL DEFAULT CURRENT_TIMESTAMP(6),
  `updatedAt` timestamp(6) NOT NULL DEFAULT CURRENT_TIMESTAMP(6) ON UPDATE CURRENT_TIMESTAMP(6),
  INDEX `IDX_designation_isActive` (`isActive`),
  INDEX `IDX_designation_level` (`level`),
  INDEX `IDX_designation_department` (`departmentId`),
  UNIQUE INDEX `IDX_092119e4b89786770c1ec3b7c0` (`code`),
  UNIQUE INDEX `UQ_designation_code` (`code`),
  UNIQUE INDEX `UQ_designation_name` (`name`),
  PRIMARY KEY (`id`)
) ENGINE = InnoDB;

-- End designations.sql

-- Begin document_versions.sql
DROP TABLE IF EXISTS `document_versions`;

CREATE TABLE `document_versions` (
  `id` varchar(36) NOT NULL,
  `documentId` varchar(36) NOT NULL,
  `version` int NOT NULL,
  `title` varchar(160) NOT NULL,
  `mimeType` varchar(120) NOT NULL,
  `size` bigint NOT NULL,
  `storageKey` varchar(512) NOT NULL,
  `checksum` varchar(64) NULL,
  `createdByUserId` char(36) NULL,
  `createdAt` timestamp(6) NOT NULL DEFAULT CURRENT_TIMESTAMP(6),
  INDEX `IDX_doc_version_createdAt` (`createdAt`),
  UNIQUE INDEX `UQ_doc_version` (`documentId`, `version`),
  PRIMARY KEY (`id`)
) ENGINE = InnoDB;

-- End document_versions.sql

-- Begin documents.sql
DROP TABLE IF EXISTS `documents`;

CREATE TABLE `documents` (
  `id` varchar(36) NOT NULL,
  `title` varchar(160) NOT NULL,
  `docCategory` varchar(160) NOT NULL,
  `mimeType` varchar(120) NOT NULL,
  `size` bigint NOT NULL,
  `ownerUserId` char(36) NULL,
  `storageProvider` enum('local', 's3') NOT NULL DEFAULT 'local',
  `currentVersion` int NOT NULL DEFAULT '1',
  `isActive` tinyint NOT NULL DEFAULT 1,
  `createdAt` timestamp(6) NOT NULL DEFAULT CURRENT_TIMESTAMP(6),
  `updatedAt` timestamp(6) NOT NULL DEFAULT CURRENT_TIMESTAMP(6) ON UPDATE CURRENT_TIMESTAMP(6),
  `status` enum('pending', 'approved', 'rejected') NOT NULL DEFAULT 'pending',
  `employeeId` varchar(36) NULL,
  INDEX `IDX_doc_isActive` (`isActive`),
  INDEX `IDX_doc_owner` (`ownerUserId`),
  PRIMARY KEY (`id`)
) ENGINE = InnoDB;

-- End documents.sql

-- Begin employee_addresses.sql
DROP TABLE IF EXISTS `employee_addresses`;

CREATE TABLE `employee_addresses` (
  `id` varchar(36) NOT NULL,
  `employeeId` char NOT NULL,
  `type` enum('home', 'current', 'permanent', 'work', 'other') NOT NULL DEFAULT 'other',
  `line1` varchar(255) NOT NULL,
  `line2` varchar(255) NULL,
  `city` varchar(120) NOT NULL,
  `state` varchar(120) NULL,
  `postalCode` varchar(20) NULL,
  `country` varchar(3) NULL,
  `latitude` decimal(10, 7) NULL,
  `longitude` decimal(10, 7) NULL,
  `fromDate` date NULL,
  `toDate` date NULL,
  `isPrimary` tinyint NOT NULL DEFAULT 0,
  `isActive` tinyint NOT NULL DEFAULT 1,
  `notes` text NULL,
  `createdAt` timestamp(6) NOT NULL DEFAULT CURRENT_TIMESTAMP(6),
  `updatedAt` timestamp(6) NOT NULL DEFAULT CURRENT_TIMESTAMP(6) ON UPDATE CURRENT_TIMESTAMP(6),
  INDEX `IDX_emp_addr_isPrimary` (`isPrimary`),
  INDEX `IDX_emp_addr_country` (`country`),
  INDEX `IDX_emp_addr_city` (`city`),
  INDEX `IDX_emp_addr_type` (`type`),
  INDEX `IDX_emp_addr_employee` (`employeeId`),
  PRIMARY KEY (`id`)
) ENGINE = InnoDB;

-- End employee_addresses.sql

-- Begin employee_bank_accounts.sql
DROP TABLE IF EXISTS `employee_bank_accounts`;

CREATE TABLE `employee_bank_accounts` (
  `id` varchar(36) NOT NULL,
  `accountHolderName` varchar(120) NOT NULL,
  `bankName` varchar(120) NOT NULL,
  `branchName` varchar(120) NULL,
  `accountNumber` varchar(34) NOT NULL,
  `accountType` enum('savings', 'current', 'checking', 'salary') NOT NULL DEFAULT 'savings',
  `swiftCode` varchar(11) NULL,
  `ifsc` varchar(11) NULL,
  `isPrimary` tinyint NOT NULL DEFAULT 0,
  `isActive` tinyint NOT NULL DEFAULT 1,
  `createdAt` timestamp(6) NOT NULL DEFAULT CURRENT_TIMESTAMP(6),
  `updatedAt` timestamp(6) NOT NULL DEFAULT CURRENT_TIMESTAMP(6) ON UPDATE CURRENT_TIMESTAMP(6),
  `employeeId` varchar(36) NULL,
  UNIQUE INDEX `UQ_employee_account_per_employee` (`accountNumber`),
  PRIMARY KEY (`id`)
) ENGINE = InnoDB;

-- End employee_bank_accounts.sql

-- Begin employee_documents.sql
DROP TABLE IF EXISTS `employee_documents`;

CREATE TABLE `employee_documents` (
  `id` varchar(36) NOT NULL,
  `employeeId` char NOT NULL,
  `title` varchar(160) NOT NULL,
  `type` enum(
    'id',
    'contract',
    'certificate',
    'policy',
    'other'
  ) NOT NULL DEFAULT 'other',
  `fileName` varchar(255) NOT NULL,
  `filePath` varchar(500) NOT NULL,
  `mimeType` varchar(127) NOT NULL,
  `size` int UNSIGNED NOT NULL DEFAULT '0',
  `issueDate` date NULL,
  `expiryDate` date NULL,
  `isVerified` tinyint NOT NULL DEFAULT 0,
  `isActive` tinyint NOT NULL DEFAULT 1,
  `notes` text NULL,
  `createdAt` timestamp(6) NOT NULL DEFAULT CURRENT_TIMESTAMP(6),
  `updatedAt` timestamp(6) NOT NULL DEFAULT CURRENT_TIMESTAMP(6) ON UPDATE CURRENT_TIMESTAMP(6),
  INDEX `IDX_emp_doc_type` (`type`),
  INDEX `IDX_emp_doc_employeeId` (`employeeId`),
  UNIQUE INDEX `UQ_employee_document_title_per_employee` (`employeeId`, `title`),
  PRIMARY KEY (`id`)
) ENGINE = InnoDB;

-- End employee_documents.sql

-- Begin employee_job_details.sql
DROP TABLE IF EXISTS `employee_job_details`;

CREATE TABLE `employee_job_details` (
  `id` varchar(36) NOT NULL,
  `jobType` varchar(80) NULL,
  `legalEntityId` char(36) NULL,
  `legalEntity` varchar(80) NULL,
  `workMode` enum('onsite', 'hybrid', 'remote') NULL,
  `workEmail` varchar(160) NULL,
  `workPhone` varchar(20) NULL,
  `workTimings` json NULL,
  `reasonForJobChange` text NULL,
  `otherJobDetails` json NULL,
  `jobTitle` varchar(160) NULL,
  `jobLevel` varchar(80) NULL,
  `jobGrade` varchar(40) NULL,
  `band` varchar(80) NULL,
  `costCenter` varchar(80) NULL,
  `departmentId` char(36) NULL,
  `department` varchar(80) NULL,
  `managerId` char(36) NULL,
  `manager` varchar(80) NULL,
  `hrId` char(36) NULL,
  `hr` varchar(80) NULL,
  `shiftId` char(36) NULL,
  `shift` varchar(80) NULL,
  `workLocation` varchar(160) NULL,
  `effectiveFrom` date NULL,
  `effectiveTo` date NULL,
  `probationEndDate` date NULL,
  `confirmationDate` date NULL,
  `isActive` tinyint NOT NULL DEFAULT 1,
  `createdAt` timestamp(6) NOT NULL DEFAULT CURRENT_TIMESTAMP(6),
  `updatedAt` timestamp(6) NOT NULL DEFAULT CURRENT_TIMESTAMP(6) ON UPDATE CURRENT_TIMESTAMP(6),
  `role` enum('admin', 'manager', 'employee', 'user', 'hr') NOT NULL DEFAULT 'user',
  `roleId` char(36) NULL,
  `employeeId` varchar(36) NULL,
  INDEX `IDX_emp_job_shift` (`shiftId`),
  INDEX `IDX_emp_job_manager` (`managerId`),
  INDEX `IDX_emp_job_department` (`departmentId`),
  PRIMARY KEY (`id`)
) ENGINE = InnoDB;

-- End employee_job_details.sql

-- Begin employee_personal_details.sql
DROP TABLE IF EXISTS `employee_personal_details`;

CREATE TABLE `employee_personal_details` (
  `id` varchar(36) NOT NULL,
  `employeeId` varchar(36) NOT NULL,
  `profilePicUrl` varchar(750) NULL,
  `firstName` varchar(120) NULL,
  `lastName` varchar(120) NULL,
  `middleName` varchar(120) NULL,
  `displayName` varchar(240) NULL,
  `phoneNumber` varchar(20) NULL,
  `dateOfBirth` date NULL,
  `gender` enum('male', 'female', 'other', 'prefer_not_to_say') NULL,
  `personalEmail` varchar(160) NULL,
  `alternativePhone` varchar(20) NULL,
  `maritalStatus` enum(
    'single',
    'married',
    'divorced',
    'widowed',
    'separated',
    'other'
  ) NOT NULL DEFAULT 'single',
  `spouseName` varchar(160) NULL,
  `fatherName` varchar(160) NULL,
  `motherName` varchar(160) NULL,
  `bloodGroup` enum('A+', 'A-', 'B+', 'B-', 'O+', 'O-', 'AB+', 'AB-') NULL,
  `nationality` varchar(80) NULL,
  `religion` varchar(80) NULL,
  `languagesKnown` json NULL,
  `hobbies` text NULL,
  `currentAddress` json NULL,
  `permanentAddress` json NULL,
  `emergencyContactName` varchar(160) NULL,
  `emergencyContactNumber` varchar(20) NULL,
  `disability` tinyint NOT NULL DEFAULT 0,
  `disabilityDetails` text NULL,
  `additionalInfo` json NULL,
  `isActive` tinyint NOT NULL DEFAULT 1,
  `createdAt` timestamp(6) NOT NULL DEFAULT CURRENT_TIMESTAMP(6),
  `updatedAt` timestamp(6) NOT NULL DEFAULT CURRENT_TIMESTAMP(6) ON UPDATE CURRENT_TIMESTAMP(6),
  INDEX `IDX_emp_personal_employee` (`employeeId`),
  UNIQUE INDEX `IDX_f9f2d14741d5cb20c90adf7a4f` (`phoneNumber`),
  UNIQUE INDEX `IDX_e498c73a5f19be1c1d68fb981f` (`personalEmail`),
  UNIQUE INDEX `UQ_emp_personal_employee` (`employeeId`),
  UNIQUE INDEX `REL_84b2c14a8416a587825facafb6` (`employeeId`),
  PRIMARY KEY (`id`)
) ENGINE = InnoDB;

-- End employee_personal_details.sql

-- Begin employee_salary_details.sql
DROP TABLE IF EXISTS `employee_salary_details`;

CREATE TABLE `employee_salary_details` (
  `id` varchar(36) NOT NULL,
  `payFrequency` enum('monthly', 'biweekly', 'weekly', 'annual') NOT NULL DEFAULT 'monthly',
  `currency` varchar(3) NOT NULL DEFAULT 'INR',
  `basicPay` decimal(12, 2) NOT NULL DEFAULT '0.00',
  `hra` decimal(12, 2) NOT NULL DEFAULT '0.00',
  `allowances` decimal(12, 2) NOT NULL DEFAULT '0.00',
  `deductions` decimal(12, 2) NOT NULL DEFAULT '0.00',
  `variablePayPercent` decimal(5, 2) NOT NULL DEFAULT '0.00',
  `grossMonthly` decimal(12, 2) NOT NULL DEFAULT '0.00',
  `netMonthly` decimal(12, 2) NOT NULL DEFAULT '0.00',
  `annualCtc` decimal(14, 2) NOT NULL DEFAULT '0.00',
  `hourlyRate` decimal(12, 2) NOT NULL DEFAULT '0.00',
  `standardHoursPerWeek` decimal(6, 2) NOT NULL DEFAULT '0.00',
  `overtimeRatePercent` decimal(5, 2) NOT NULL DEFAULT '0.00',
  `bonusAnnual` decimal(12, 2) NOT NULL DEFAULT '0.00',
  `otherEarnings` decimal(12, 2) NOT NULL DEFAULT '0.00',
  `otherDeductions` decimal(12, 2) NOT NULL DEFAULT '0.00',
  `taxWithholdingPercent` decimal(5, 2) NOT NULL DEFAULT '0.00',
  `paymentMethod` enum('bank_transfer', 'cash', 'cheque', 'other') NULL,
  `bankAccountId` char(36) NULL,
  `effectiveFrom` date NULL,
  `effectiveTo` date NULL,
  `isActive` tinyint NOT NULL DEFAULT 1,
  `createdAt` timestamp(6) NOT NULL DEFAULT CURRENT_TIMESTAMP(6),
  `updatedAt` timestamp(6) NOT NULL DEFAULT CURRENT_TIMESTAMP(6) ON UPDATE CURRENT_TIMESTAMP(6),
  `monthlyStipend` decimal(10, 2) NULL,
  `employeeId` varchar(36) NULL,
  INDEX `IDX_emp_salary_currency` (`currency`),
  PRIMARY KEY (`id`)
) ENGINE = InnoDB;

-- End employee_salary_details.sql

-- Begin employee_statutory_ids.sql
DROP TABLE IF EXISTS `employee_statutory_ids`;

CREATE TABLE `employee_statutory_ids` (
  `id` varchar(36) NOT NULL,
  `employeeId` char NOT NULL,
  `type` enum(
    'pan',
    'aadhaar',
    'ssn',
    'nin',
    'tax',
    'passport',
    'driver_license',
    'other'
  ) NOT NULL DEFAULT 'other',
  `idNumber` varchar(80) NOT NULL,
  `issuedBy` varchar(120) NULL,
  `issueDate` date NULL,
  `expiryDate` date NULL,
  `country` varchar(3) NULL,
  `isVerified` tinyint NOT NULL DEFAULT 0,
  `notes` text NULL,
  `isActive` tinyint NOT NULL DEFAULT 1,
  `createdAt` timestamp(6) NOT NULL DEFAULT CURRENT_TIMESTAMP(6),
  `updatedAt` timestamp(6) NOT NULL DEFAULT CURRENT_TIMESTAMP(6) ON UPDATE CURRENT_TIMESTAMP(6),
  INDEX `IDX_emp_stat_id_country` (`country`),
  INDEX `IDX_emp_stat_id_type` (`type`),
  INDEX `IDX_emp_stat_id_employee` (`employeeId`),
  UNIQUE INDEX `IDX_d34f7c5bd8064951fd036032d8` (`idNumber`),
  UNIQUE INDEX `UQ_employee_statutory_idNumber` (`idNumber`),
  UNIQUE INDEX `UQ_employee_idtype_per_employee` (`employeeId`, `type`),
  PRIMARY KEY (`id`)
) ENGINE = InnoDB;

-- End employee_statutory_ids.sql

-- Begin employees.sql
DROP TABLE IF EXISTS `employees`;

CREATE TABLE `employees` (
  `id` varchar(36) NOT NULL,
  `employeeCode` varchar(40) NOT NULL,
  `sequenceNumber` int NOT NULL,
  `employmentType` enum('full_time', 'part_time', 'contract', 'intern') NOT NULL DEFAULT 'full_time',
  `status` enum(
    'active',
    'inactive',
    'terminated',
    'on_leave',
    'probation',
    'resigned'
  ) NOT NULL DEFAULT 'active',
  `hireDate` date NOT NULL,
  `exitDate` date NULL,
  `isCustom` tinyint NOT NULL DEFAULT 0,
  `isActive` tinyint NOT NULL DEFAULT 1,
  `onboardingStatus` enum('PENDING', 'PARTIAL', 'COMPLETED') NOT NULL DEFAULT 'PENDING',
  `legalEntityId` char(36) NULL,
  `bussinessUnitId` char(36) NULL,
  `createdAt` timestamp(6) NOT NULL DEFAULT CURRENT_TIMESTAMP(6),
  `updatedAt` timestamp(6) NOT NULL DEFAULT CURRENT_TIMESTAMP(6) ON UPDATE CURRENT_TIMESTAMP(6),
  UNIQUE INDEX `UQ_employee_sequenceNumber` (`sequenceNumber`),
  INDEX `IDX_employee_status` (`status`),
  UNIQUE INDEX `IDX_e3d0372d1ebe64cf827743666c` (`employeeCode`),
  UNIQUE INDEX `IDX_b77b08ac1a8fef7e1457f003e6` (`sequenceNumber`),
  UNIQUE INDEX `UQ_employee_code` (`employeeCode`),
  PRIMARY KEY (`id`)
) ENGINE = InnoDB;

-- End employees.sql

-- Begin exit_checklist_master.sql
DROP TABLE IF EXISTS `exit_checklist_master`;

CREATE TABLE `exit_checklist_master` (
  `id` varchar(36) NOT NULL,
  `name` varchar(160) NOT NULL,
  `code` varchar(40) NULL,
  `category` varchar(80) NULL,
  `description` text NULL,
  `isMandatory` tinyint NOT NULL DEFAULT 0,
  `requiresAssetClearance` tinyint NOT NULL DEFAULT 0,
  `requiresFinanceClearance` tinyint NOT NULL DEFAULT 0,
  `requiresItClearance` tinyint NOT NULL DEFAULT 0,
  `requiresHrInterview` tinyint NOT NULL DEFAULT 0,
  `defaultAssigneeId` char NULL,
  `estimatedDays` int NULL,
  `isActive` tinyint NOT NULL DEFAULT 1,
  `createdAt` timestamp(6) NOT NULL DEFAULT CURRENT_TIMESTAMP(6),
  `updatedAt` timestamp(6) NOT NULL DEFAULT CURRENT_TIMESTAMP(6) ON UPDATE CURRENT_TIMESTAMP(6),
  INDEX `IDX_exit_checklist_master_isActive` (`isActive`),
  INDEX `IDX_exit_checklist_master_category` (`category`),
  UNIQUE INDEX `IDX_5ef44b55090a60ebe75240d2bf` (`code`),
  UNIQUE INDEX `UQ_exit_checklist_master_code` (`code`),
  UNIQUE INDEX `UQ_exit_checklist_master_name` (`name`),
  PRIMARY KEY (`id`)
) ENGINE = InnoDB;

-- End exit_checklist_master.sql

-- Begin exit_processes.sql
DROP TABLE IF EXISTS `exit_processes`;

CREATE TABLE `exit_processes` (
  `id` varchar(36) NOT NULL,
  `employeeId` char NOT NULL,
  `status` enum(
    'initiated',
    'in_progress',
    'cleared',
    'completed',
    'canceled'
  ) NOT NULL DEFAULT 'initiated',
  `startDate` date NOT NULL,
  `plannedExitDate` date NULL,
  `actualExitDate` date NULL,
  `exitInterviewDate` date NULL,
  `reason` text NULL,
  `assetsCleared` tinyint NOT NULL DEFAULT 0,
  `financeCleared` tinyint NOT NULL DEFAULT 0,
  `itCleared` tinyint NOT NULL DEFAULT 0,
  `hrCleared` tinyint NOT NULL DEFAULT 0,
  `managerCleared` tinyint NOT NULL DEFAULT 0,
  `clearanceNotes` text NULL,
  `completedAt` timestamp NULL,
  `isActive` tinyint NOT NULL DEFAULT 1,
  `createdAt` timestamp(6) NOT NULL DEFAULT CURRENT_TIMESTAMP(6),
  `updatedAt` timestamp(6) NOT NULL DEFAULT CURRENT_TIMESTAMP(6) ON UPDATE CURRENT_TIMESTAMP(6),
  INDEX `IDX_exit_process_actual` (`actualExitDate`),
  INDEX `IDX_exit_process_planned` (`plannedExitDate`),
  INDEX `IDX_exit_process_start` (`startDate`),
  INDEX `IDX_exit_process_status` (`status`),
  INDEX `IDX_exit_process_employee` (`employeeId`),
  PRIMARY KEY (`id`)
) ENGINE = InnoDB;

-- End exit_processes.sql

-- Begin exit_tasks.sql
DROP TABLE IF EXISTS `exit_tasks`;

CREATE TABLE `exit_tasks` (
  `id` varchar(36) NOT NULL,
  `employeeId` char NOT NULL,
  `title` varchar(160) NOT NULL,
  `description` text NULL,
  `status` enum('pending', 'in_progress', 'completed', 'canceled') NOT NULL DEFAULT 'pending',
  `dueDate` date NULL,
  `completedAt` timestamp NULL,
  `assignedToId` char NULL,
  `isMandatory` tinyint NOT NULL DEFAULT 1,
  `isActive` tinyint NOT NULL DEFAULT 1,
  `createdAt` timestamp(6) NOT NULL DEFAULT CURRENT_TIMESTAMP(6),
  `updatedAt` timestamp(6) NOT NULL DEFAULT CURRENT_TIMESTAMP(6) ON UPDATE CURRENT_TIMESTAMP(6),
  INDEX `IDX_exit_task_dueDate` (`dueDate`),
  INDEX `IDX_exit_task_status` (`status`),
  INDEX `IDX_exit_task_employee` (`employeeId`),
  PRIMARY KEY (`id`)
) ENGINE = InnoDB;

-- End exit_tasks.sql

-- Begin final_settlements.sql
DROP TABLE IF EXISTS `final_settlements`;

CREATE TABLE `final_settlements` (
  `id` varchar(36) NOT NULL,
  `employeeId` char NOT NULL,
  `lastWorkingDate` date NOT NULL,
  `noticePeriodDays` int NULL,
  `settlementDate` date NULL,
  `status` enum(
    'draft',
    'processing',
    'approved',
    'paid',
    'canceled'
  ) NOT NULL DEFAULT 'draft',
  `salaryDue` decimal(14, 2) NOT NULL DEFAULT '0.00',
  `leaveEncashment` decimal(14, 2) NOT NULL DEFAULT '0.00',
  `gratuity` decimal(14, 2) NOT NULL DEFAULT '0.00',
  `bonus` decimal(14, 2) NOT NULL DEFAULT '0.00',
  `otherEarnings` decimal(14, 2) NOT NULL DEFAULT '0.00',
  `totalEarnings` decimal(14, 2) NOT NULL DEFAULT '0.00',
  `statutoryDeductions` decimal(14, 2) NOT NULL DEFAULT '0.00',
  `otherDeductions` decimal(14, 2) NOT NULL DEFAULT '0.00',
  `totalDeductions` decimal(14, 2) NOT NULL DEFAULT '0.00',
  `netPayable` decimal(14, 2) NOT NULL DEFAULT '0.00',
  `referenceCode` varchar(40) NULL,
  `bankAccountId` char NULL,
  `remarks` text NULL,
  `isActive` tinyint NOT NULL DEFAULT 1,
  `createdAt` timestamp(6) NOT NULL DEFAULT CURRENT_TIMESTAMP(6),
  `updatedAt` timestamp(6) NOT NULL DEFAULT CURRENT_TIMESTAMP(6) ON UPDATE CURRENT_TIMESTAMP(6),
  INDEX `IDX_fs_settlementDate` (`settlementDate`),
  INDEX `IDX_fs_status` (`status`),
  INDEX `IDX_fs_employee` (`employeeId`),
  UNIQUE INDEX `IDX_e39badc8da421b61f7085ebbe7` (`referenceCode`),
  UNIQUE INDEX `UQ_final_settlement_ref` (`referenceCode`),
  PRIMARY KEY (`id`)
) ENGINE = InnoDB;

-- End final_settlements.sql

-- Begin holidays.sql
DROP TABLE IF EXISTS `holidays`;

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

-- End holidays.sql

-- Begin job_types.sql
DROP TABLE IF EXISTS `job_types`;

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

-- End job_types.sql

-- Begin leave_allocations.sql
DROP TABLE IF EXISTS `leave_allocations`;

CREATE TABLE `leave_allocations` (
  `id` varchar(36) NOT NULL,
  `employeeId` char NOT NULL,
  `leaveTypeId` char NOT NULL,
  `year` int UNSIGNED NOT NULL,
  `allocatedDays` decimal(5, 2) NOT NULL,
  `referenceCode` varchar(40) NULL,
  `reason` text NULL,
  `allocatedBy` int UNSIGNED NULL,
  `isActive` tinyint NOT NULL DEFAULT 1,
  `createdAt` timestamp(6) NOT NULL DEFAULT CURRENT_TIMESTAMP(6),
  `updatedAt` timestamp(6) NOT NULL DEFAULT CURRENT_TIMESTAMP(6) ON UPDATE CURRENT_TIMESTAMP(6),
  INDEX `IDX_leave_alloc_year` (`year`),
  INDEX `IDX_leave_alloc_type` (`leaveTypeId`),
  INDEX `IDX_leave_alloc_employee` (`employeeId`),
  PRIMARY KEY (`id`)
) ENGINE = InnoDB;

-- End leave_allocations.sql

-- Begin leave_assignments.sql
DROP TABLE IF EXISTS `leave_assignments`;

CREATE TABLE `leave_assignments` (
  `id` varchar(36) NOT NULL,
  `employeeId` char NOT NULL,
  `leaveTypeId` char NOT NULL,
  `periodStart` date NOT NULL,
  `periodEnd` date NOT NULL,
  `openingBalance` decimal(5, 2) NOT NULL DEFAULT '0.00',
  `allocated` decimal(5, 2) NOT NULL DEFAULT '0.00',
  `used` decimal(5, 2) NOT NULL DEFAULT '0.00',
  `carriedForward` decimal(5, 2) NOT NULL DEFAULT '0.00',
  `balance` decimal(5, 2) NOT NULL DEFAULT '0.00',
  `notes` text NULL,
  `isActive` tinyint NOT NULL DEFAULT 1,
  `createdAt` timestamp(6) NOT NULL DEFAULT CURRENT_TIMESTAMP(6),
  `updatedAt` timestamp(6) NOT NULL DEFAULT CURRENT_TIMESTAMP(6) ON UPDATE CURRENT_TIMESTAMP(6),
  INDEX `IDX_leave_assignment_start` (`periodStart`),
  INDEX `IDX_leave_assignment_type` (`leaveTypeId`),
  INDEX `IDX_leave_assignment_employee` (`employeeId`),
  UNIQUE INDEX `UQ_leave_assignment_period` (
    `employeeId`,
    `leaveTypeId`,
    `periodStart`,
    `periodEnd`
  ),
  PRIMARY KEY (`id`)
) ENGINE = InnoDB;

-- End leave_assignments.sql

-- Begin leave_balances.sql
DROP TABLE IF EXISTS `leave_balances`;

CREATE TABLE `leave_balances` (
  `id` varchar(36) NOT NULL,
  `totalDays` int NOT NULL DEFAULT '0',
  `usedDays` int NOT NULL DEFAULT '0',
  `carryForward` int NULL,
  `updatedAt` datetime(6) NOT NULL DEFAULT CURRENT_TIMESTAMP(6) ON UPDATE CURRENT_TIMESTAMP(6),
  `employeeId` varchar(36) NOT NULL,
  `leaveTypeId` varchar(36) NOT NULL,
  UNIQUE INDEX `IDX_23422bcc31012562335450c373` (`employeeId`, `leaveTypeId`),
  PRIMARY KEY (`id`)
) ENGINE = InnoDB;

-- End leave_balances.sql

-- Begin leave_requests.sql
DROP TABLE IF EXISTS `leave_requests`;

CREATE TABLE `leave_requests` (
  `id` varchar(36) NOT NULL,
  `employeeId` varchar(36) NOT NULL,
  `leaveTypeId` varchar(36) NOT NULL,
  `startDate` date NOT NULL,
  `endDate` date NOT NULL,
  `totalDays` decimal(5, 2) NOT NULL,
  `status` enum('pending', 'approved', 'rejected', 'cancelled') NOT NULL DEFAULT 'pending',
  `reason` text NOT NULL,
  `isHalfDay` tinyint NOT NULL DEFAULT 0,
  `approvedBy` char NULL,
  `approvedAt` timestamp NULL,
  `isActive` tinyint NOT NULL DEFAULT 1,
  `createdAt` timestamp(6) NOT NULL DEFAULT CURRENT_TIMESTAMP(6),
  `updatedAt` timestamp(6) NOT NULL DEFAULT CURRENT_TIMESTAMP(6) ON UPDATE CURRENT_TIMESTAMP(6),
  `managerId` varchar(255) NULL,
  `hrId` varchar(255) NULL,
  `isManagerApproval` tinyint NOT NULL DEFAULT 1,
  `ishrApproval` tinyint NOT NULL DEFAULT 1,
  INDEX `IDX_leave_req_startDate` (`startDate`),
  INDEX `IDX_leave_req_status` (`status`),
  INDEX `IDX_leave_req_hr` (`hrId`),
  INDEX `IDX_leave_req_manager` (`managerId`),
  INDEX `IDX_leave_req_type` (`leaveTypeId`),
  INDEX `IDX_leave_req_employee` (`employeeId`),
  PRIMARY KEY (`id`)
) ENGINE = InnoDB;

-- End leave_requests.sql

-- Begin leave_types.sql
DROP TABLE IF EXISTS `leave_types`;

CREATE TABLE `leave_types` (
  `id` varchar(36) NOT NULL,
  `name` varchar(120) NOT NULL,
  `code` varchar(40) NULL,
  `description` text NULL,
  `leaveType` varchar(255) NULL,
  `accrualType` varchar(255) NULL,
  `accrualRate` varchar(255) NULL,
  `maxDaysPerYear` decimal(5, 2) NOT NULL DEFAULT '0.00',
  `totalLeaves` decimal(5, 2) NOT NULL DEFAULT '0.00',
  `allowHalfDay` tinyint NOT NULL DEFAULT 0,
  `proRataOnJoining` tinyint NOT NULL DEFAULT 0,
  `autoRestOnYearEnd` tinyint NOT NULL DEFAULT 0,
  `enableLeaveBalanceTracking` tinyint NOT NULL DEFAULT 1,
  `carryForward` tinyint NOT NULL DEFAULT 0,
  `maxCarryForward` decimal(5, 2) NOT NULL DEFAULT '0.00',
  `requiresApproval` tinyint NOT NULL DEFAULT 1,
  `isPaid` tinyint NOT NULL DEFAULT 1,
  `isActive` tinyint NOT NULL DEFAULT 1,
  `isGloballyEligible` tinyint NOT NULL DEFAULT 1,
  `eligibilityRule` json NULL,
  `createdAt` timestamp(6) NOT NULL DEFAULT CURRENT_TIMESTAMP(6),
  `updatedAt` timestamp(6) NOT NULL DEFAULT CURRENT_TIMESTAMP(6) ON UPDATE CURRENT_TIMESTAMP(6),
  INDEX `IDX_leave_type_isActive` (`isActive`),
  UNIQUE INDEX `UQ_leave_type_code` (`code`),
  UNIQUE INDEX `UQ_leave_type_name` (`name`),
  PRIMARY KEY (`id`)
) ENGINE = InnoDB;

-- End leave_types.sql

-- Begin localizations.sql
DROP TABLE IF EXISTS `localizations`;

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

-- End localizations.sql

-- Begin locations.sql
DROP TABLE IF EXISTS `locations`;

CREATE TABLE `locations` (
  `id` varchar(36) NOT NULL,
  `name` varchar(120) NOT NULL,
  `code` varchar(40) NULL,
  `addressLine1` varchar(255) NULL,
  `addressLine2` varchar(255) NULL,
  `city` varchar(120) NULL,
  `state` varchar(120) NULL,
  `postalCode` varchar(20) NULL,
  `country` varchar(3) NULL,
  `latitude` decimal(10, 7) NULL,
  `longitude` decimal(10, 7) NULL,
  `timezone` varchar(64) NULL,
  `phone` varchar(20) NULL,
  `email` varchar(160) NULL,
  `isActive` tinyint NOT NULL DEFAULT 1,
  `createdAt` timestamp(6) NOT NULL DEFAULT CURRENT_TIMESTAMP(6),
  `updatedAt` timestamp(6) NOT NULL DEFAULT CURRENT_TIMESTAMP(6) ON UPDATE CURRENT_TIMESTAMP(6),
  INDEX `IDX_location_country` (`country`),
  INDEX `IDX_location_city` (`city`),
  UNIQUE INDEX `IDX_1c65ef243169e51b514c814eea` (`code`),
  UNIQUE INDEX `UQ_location_code` (`code`),
  UNIQUE INDEX `UQ_location_name` (`name`),
  PRIMARY KEY (`id`)
) ENGINE = InnoDB;

-- End locations.sql

-- Begin organization_department_mapping.sql
DROP TABLE IF EXISTS `organization_department_mapping`;

CREATE TABLE `organization_department_mapping` (
  `id` varchar(36) NOT NULL,
  `organizationId` varchar(36) NOT NULL,
  `departmentId` varchar(36) NOT NULL,
  `order` int NULL,
  `metadata` json NULL,
  `createdByUserId` varchar(36) NULL,
  `isActive` tinyint NOT NULL DEFAULT 1,
  `createdAt` timestamp(6) NOT NULL DEFAULT CURRENT_TIMESTAMP(6),
  `updatedAt` timestamp(6) NOT NULL DEFAULT CURRENT_TIMESTAMP(6) ON UPDATE CURRENT_TIMESTAMP(6),
  INDEX `IDX_org_dept_order` (`order`),
  INDEX `IDX_org_dept_deptId` (`departmentId`),
  INDEX `IDX_org_dept_orgId` (`organizationId`),
  UNIQUE INDEX `UQ_org_dept` (`organizationId`, `departmentId`),
  PRIMARY KEY (`id`)
) ENGINE = InnoDB;

-- End organization_department_mapping.sql

-- Begin organization_designation_mapping.sql
DROP TABLE IF EXISTS `organization_designation_mapping`;

CREATE TABLE `organization_designation_mapping` (
  `id` varchar(36) NOT NULL,
  `organizationId` varchar(36) NOT NULL,
  `designationId` varchar(36) NOT NULL,
  `order` int NULL,
  `metadata` json NULL,
  `createdByUserId` varchar(36) NULL,
  `isActive` tinyint NOT NULL DEFAULT 1,
  `createdAt` timestamp(6) NOT NULL DEFAULT CURRENT_TIMESTAMP(6),
  `updatedAt` timestamp(6) NOT NULL DEFAULT CURRENT_TIMESTAMP(6) ON UPDATE CURRENT_TIMESTAMP(6),
  INDEX `IDX_org_designation_order` (`order`),
  INDEX `IDX_org_designation_designationId` (`designationId`),
  INDEX `IDX_org_designation_orgId` (`organizationId`),
  UNIQUE INDEX `UQ_org_designation` (`organizationId`, `designationId`),
  PRIMARY KEY (`id`)
) ENGINE = InnoDB;

-- End organization_designation_mapping.sql

-- Begin organization_holiday_mapping.sql
DROP TABLE IF EXISTS `organization_holiday_mapping`;

CREATE TABLE `organization_holiday_mapping` (
  `id` varchar(36) NOT NULL,
  `organizationId` varchar(36) NOT NULL,
  `holidayId` varchar(36) NOT NULL,
  `order` int NULL,
  `metadata` json NULL,
  `createdByUserId` varchar(36) NULL,
  `isActive` tinyint NOT NULL DEFAULT 1,
  `createdAt` timestamp(6) NOT NULL DEFAULT CURRENT_TIMESTAMP(6),
  `updatedAt` timestamp(6) NOT NULL DEFAULT CURRENT_TIMESTAMP(6) ON UPDATE CURRENT_TIMESTAMP(6),
  INDEX `IDX_org_holiday_order` (`order`),
  INDEX `IDX_org_holiday_holidayId` (`holidayId`),
  INDEX `IDX_org_holiday_orgId` (`organizationId`),
  UNIQUE INDEX `UQ_org_holiday` (`organizationId`, `holidayId`),
  PRIMARY KEY (`id`)
) ENGINE = InnoDB;

-- End organization_holiday_mapping.sql

-- Begin organization_job_type_mapping.sql
DROP TABLE IF EXISTS `organization_job_type_mapping`;

CREATE TABLE `organization_job_type_mapping` (
  `id` varchar(255) NOT NULL,
  `organizationId` varchar(36) NOT NULL,
  `jobTypeId` varchar(36) NOT NULL,
  `order` int NULL,
  `metadata` json NULL,
  `createdByUserId` varchar(36) NULL,
  `isActive` tinyint NOT NULL DEFAULT 1,
  `createdAt` timestamp(6) NOT NULL DEFAULT CURRENT_TIMESTAMP(6),
  `updatedAt` timestamp(6) NOT NULL DEFAULT CURRENT_TIMESTAMP(6) ON UPDATE CURRENT_TIMESTAMP(6),
  INDEX `IDX_org_job_type_order` (`order`),
  INDEX `IDX_org_job_type_jobTypeId` (`jobTypeId`),
  INDEX `IDX_org_job_type_orgId` (`organizationId`),
  UNIQUE INDEX `UQ_org_job_type` (`organizationId`, `jobTypeId`),
  PRIMARY KEY (`id`)
) ENGINE = InnoDB;

-- End organization_job_type_mapping.sql

-- Begin organization_localization_mapping.sql
DROP TABLE IF EXISTS `organization_localization_mapping`;

CREATE TABLE `organization_localization_mapping` (
  `id` varchar(255) NOT NULL,
  `organizationId` varchar(36) NOT NULL,
  `localizationId` varchar(36) NOT NULL,
  `order` int NULL,
  `metadata` json NULL,
  `createdByUserId` varchar(36) NULL,
  `isActive` tinyint NOT NULL DEFAULT 1,
  `createdAt` timestamp(6) NOT NULL DEFAULT CURRENT_TIMESTAMP(6),
  `updatedAt` timestamp(6) NOT NULL DEFAULT CURRENT_TIMESTAMP(6) ON UPDATE CURRENT_TIMESTAMP(6),
  INDEX `IDX_org_localization_order` (`order`),
  INDEX `IDX_org_localization_localizationId` (`localizationId`),
  INDEX `IDX_org_localization_orgId` (`organizationId`),
  UNIQUE INDEX `UQ_org_localization` (`organizationId`, `localizationId`),
  PRIMARY KEY (`id`)
) ENGINE = InnoDB;

-- End organization_localization_mapping.sql

-- Begin organization_policy_mapping.sql
DROP TABLE IF EXISTS `organization_policy_mapping`;

CREATE TABLE `organization_policy_mapping` (
  `id` varchar(255) NOT NULL,
  `organizationId` varchar(36) NOT NULL,
  `policyId` varchar(36) NOT NULL,
  `order` int NULL,
  `metadata` json NULL,
  `createdByUserId` varchar(36) NULL,
  `isActive` tinyint NOT NULL DEFAULT 1,
  `createdAt` timestamp(6) NOT NULL DEFAULT CURRENT_TIMESTAMP(6),
  `updatedAt` timestamp(6) NOT NULL DEFAULT CURRENT_TIMESTAMP(6) ON UPDATE CURRENT_TIMESTAMP(6),
  INDEX `IDX_org_policy_order` (`order`),
  INDEX `IDX_org_policy_policyId` (`policyId`),
  INDEX `IDX_org_policy_orgId` (`organizationId`),
  UNIQUE INDEX `UQ_org_policy` (`organizationId`, `policyId`),
  PRIMARY KEY (`id`)
) ENGINE = InnoDB;

-- End organization_policy_mapping.sql

-- Begin organization_settings.sql
DROP TABLE IF EXISTS `organization_settings`;

CREATE TABLE `organization_settings` (
  `id` varchar(36) NOT NULL,
  `organizationId` varchar(36) NOT NULL,
  `workingDaysCsv` varchar(30) NOT NULL DEFAULT 'MON,TUE,WED,THU,FRI',
  `weekStartDay` varchar(10) NOT NULL DEFAULT 'MONDAY',
  `fiscalYearStartDate` date NULL,
  `fiscalYearEndDate` date NULL,
  `defaultLeavePolicyId` char(36) NULL,
  `defaultShiftId` char(36) NULL,
  `isTwoFactorRequired` tinyint NOT NULL DEFAULT 0,
  `isAuditTrailEnabled` tinyint NOT NULL DEFAULT 1,
  `isGdprCompliant` tinyint NOT NULL DEFAULT 0,
  `dataRetentionDays` int NULL,
  `reportingCycle` enum('monthly', 'quarterly', 'yearly') NOT NULL DEFAULT 'monthly',
  `lastSyncTimestamp` timestamp NULL,
  `updatedByUserId` varchar(255) NULL,
  `updatedAt` timestamp(6) NOT NULL DEFAULT CURRENT_TIMESTAMP(6) ON UPDATE CURRENT_TIMESTAMP(6),
  INDEX `IDX_settings_updatedByUser` (`updatedByUserId`),
  INDEX `IDX_settings_orgId` (`organizationId`),
  PRIMARY KEY (`id`)
) ENGINE = InnoDB;

-- End organization_settings.sql

-- Begin organization_shift_mapping.sql
DROP TABLE IF EXISTS `organization_shift_mapping`;

CREATE TABLE `organization_shift_mapping` (
  `id` varchar(255) NOT NULL,
  `organizationId` varchar(36) NOT NULL,
  `shiftId` varchar(36) NOT NULL,
  `order` int NULL,
  `metadata` json NULL,
  `createdByUserId` varchar(36) NULL,
  `isActive` tinyint NOT NULL DEFAULT 1,
  `createdAt` timestamp(6) NOT NULL DEFAULT CURRENT_TIMESTAMP(6),
  `updatedAt` timestamp(6) NOT NULL DEFAULT CURRENT_TIMESTAMP(6) ON UPDATE CURRENT_TIMESTAMP(6),
  INDEX `IDX_org_shift_order` (`order`),
  INDEX `IDX_org_shift_shiftId` (`shiftId`),
  INDEX `IDX_org_shift_orgId` (`organizationId`),
  UNIQUE INDEX `UQ_org_shift` (`organizationId`, `shiftId`),
  PRIMARY KEY (`id`)
) ENGINE = InnoDB;

-- End organization_shift_mapping.sql

-- Begin organization.sql
DROP TABLE IF EXISTS `organization`;

CREATE TABLE `organization` (
  `id` varchar(36) NOT NULL,
  `orgCode` varchar(40) NOT NULL,
  `orgName` varchar(120) NOT NULL,
  `legalEntityName` varchar(160) NULL,
  `domainName` varchar(100) NULL,
  `industryType` varchar(80) NULL,
  `countryName` varchar(80) NULL,
  `stateName` varchar(80) NULL,
  `cityName` varchar(80) NULL,
  `defaultCurrency` varchar(10) NULL,
  `defaultTimezone` varchar(50) NULL,
  `defaultLanguage` varchar(20) NULL,
  `logoUrl` text NULL,
  `contactEmail` varchar(160) NULL,
  `contactPhone` varchar(20) NULL,
  `groupId` varchar(36) NULL,
  `isActive` tinyint NOT NULL DEFAULT 1,
  `createdByUserId` varchar(255) NULL,
  `createdAt` timestamp(6) NOT NULL DEFAULT CURRENT_TIMESTAMP(6),
  `updatedAt` timestamp(6) NOT NULL DEFAULT CURRENT_TIMESTAMP(6) ON UPDATE CURRENT_TIMESTAMP(6),
  INDEX `IDX_org_isActive` (`isActive`),
  INDEX `IDX_org_groupId` (`groupId`),
  INDEX `IDX_org_orgCode` (`orgCode`),
  UNIQUE INDEX `UQ_org_orgCode` (`orgCode`),
  PRIMARY KEY (`id`)
) ENGINE = InnoDB;

-- End organization.sql

-- Begin otp_codes.sql
DROP TABLE IF EXISTS `otp_codes`;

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

-- End otp_codes.sql

-- Begin payroll_run_item_breakups.sql
DROP TABLE IF EXISTS `payroll_run_item_breakups`;

CREATE TABLE `payroll_run_item_breakups` (
  `id` varchar(36) NOT NULL,
  `payrollRunItemId` char NOT NULL,
  `type` enum('earning', 'deduction') NOT NULL DEFAULT 'earning',
  `componentName` varchar(120) NOT NULL,
  `amount` decimal(14, 2) NOT NULL DEFAULT '0.00',
  `isTaxable` tinyint NOT NULL DEFAULT 0,
  `notes` text NULL,
  `isActive` tinyint NOT NULL DEFAULT 1,
  `createdAt` timestamp(6) NOT NULL DEFAULT CURRENT_TIMESTAMP(6),
  `updatedAt` timestamp(6) NOT NULL DEFAULT CURRENT_TIMESTAMP(6) ON UPDATE CURRENT_TIMESTAMP(6),
  INDEX `IDX_breakup_type` (`type`),
  INDEX `IDX_breakup_item` (`payrollRunItemId`),
  UNIQUE INDEX `UQ_breakup_per_item` (`payrollRunItemId`, `type`, `componentName`),
  PRIMARY KEY (`id`)
) ENGINE = InnoDB;

-- End payroll_run_item_breakups.sql

-- Begin payroll_run_items.sql
DROP TABLE IF EXISTS `payroll_run_items`;

CREATE TABLE `payroll_run_items` (
  `id` varchar(36) NOT NULL,
  `payrollRunId` char NOT NULL,
  `employeeId` char NOT NULL,
  `basicPay` decimal(14, 2) NOT NULL DEFAULT '0.00',
  `allowances` decimal(14, 2) NOT NULL DEFAULT '0.00',
  `deductions` decimal(14, 2) NOT NULL DEFAULT '0.00',
  `grossPay` decimal(14, 2) NOT NULL DEFAULT '0.00',
  `netPay` decimal(14, 2) NOT NULL DEFAULT '0.00',
  `status` enum('draft', 'processed', 'paid', 'canceled') NOT NULL DEFAULT 'draft',
  `notes` text NULL,
  `isActive` tinyint NOT NULL DEFAULT 1,
  `createdAt` timestamp(6) NOT NULL DEFAULT CURRENT_TIMESTAMP(6),
  `updatedAt` timestamp(6) NOT NULL DEFAULT CURRENT_TIMESTAMP(6) ON UPDATE CURRENT_TIMESTAMP(6),
  INDEX `IDX_payroll_item_employee` (`employeeId`),
  INDEX `IDX_payroll_item_run` (`payrollRunId`),
  UNIQUE INDEX `UQ_payroll_item_run_employee` (`payrollRunId`, `employeeId`),
  PRIMARY KEY (`id`)
) ENGINE = InnoDB;

-- End payroll_run_items.sql

-- Begin payroll_runs.sql
DROP TABLE IF EXISTS `payroll_runs`;

CREATE TABLE `payroll_runs` (
  `id` varchar(36) NOT NULL,
  `code` varchar(40) NULL,
  `periodStart` date NOT NULL,
  `periodEnd` date NOT NULL,
  `payDate` date NULL,
  `status` enum(
    'draft',
    'processing',
    'processed',
    'paid',
    'canceled'
  ) NOT NULL DEFAULT 'draft',
  `totalEmployees` int UNSIGNED NOT NULL DEFAULT '0',
  `totalGross` decimal(14, 2) NOT NULL DEFAULT '0.00',
  `totalDeductions` decimal(14, 2) NOT NULL DEFAULT '0.00',
  `totalNet` decimal(14, 2) NOT NULL DEFAULT '0.00',
  `isLocked` tinyint NOT NULL DEFAULT 0,
  `isActive` tinyint NOT NULL DEFAULT 1,
  `notes` text NULL,
  `createdAt` timestamp(6) NOT NULL DEFAULT CURRENT_TIMESTAMP(6),
  `updatedAt` timestamp(6) NOT NULL DEFAULT CURRENT_TIMESTAMP(6) ON UPDATE CURRENT_TIMESTAMP(6),
  INDEX `IDX_payroll_payDate` (`payDate`),
  INDEX `IDX_payroll_periodStart` (`periodStart`),
  INDEX `IDX_payroll_status` (`status`),
  UNIQUE INDEX `IDX_d4cc301f47ece989f47432cf19` (`code`),
  UNIQUE INDEX `UQ_payroll_period` (`periodStart`, `periodEnd`),
  PRIMARY KEY (`id`)
) ENGINE = InnoDB;

-- End payroll_runs.sql

-- Begin policy.sql
DROP TABLE IF EXISTS `policy`;

CREATE TABLE `policy` (
  `id` varchar(36) NOT NULL,
  `policyCode` varchar(40) NOT NULL,
  `title` varchar(160) NOT NULL,
  `description` text NULL,
  `category` enum(
    'Leave',
    'Conduct',
    'Security',
    'IT',
    'Compliance',
    'Other'
  ) NOT NULL,
  `documentUrl` text NULL,
  `version` varchar(20) NOT NULL DEFAULT 'v1.0',
  `effectiveFrom` date NULL,
  `effectiveTo` date NULL,
  `isMandatory` tinyint NOT NULL DEFAULT 1,
  `isActive` tinyint NOT NULL DEFAULT 1,
  `visibleToRoles` json NULL,
  `createdByUserId` varchar(255) NULL,
  `createdAt` timestamp(6) NOT NULL DEFAULT CURRENT_TIMESTAMP(6),
  `updatedAt` timestamp(6) NOT NULL DEFAULT CURRENT_TIMESTAMP(6) ON UPDATE CURRENT_TIMESTAMP(6),
  INDEX `IDX_policy_isActive` (`isActive`),
  INDEX `IDX_policy_isMandatory` (`isMandatory`),
  INDEX `IDX_policy_category` (`category`),
  UNIQUE INDEX `IDX_7903f772a68fa561f677dc6ce2` (`policyCode`),
  PRIMARY KEY (`id`)
) ENGINE = InnoDB;

-- End policy.sql

-- Begin post_comments.sql
DROP TABLE IF EXISTS `post_comments`;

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

-- End post_comments.sql

-- Begin post_likes.sql
DROP TABLE IF EXISTS `post_likes`;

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

-- End post_likes.sql

-- Begin post_views.sql
DROP TABLE IF EXISTS `post_views`;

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

-- End post_views.sql

-- Begin posts.sql
DROP TABLE IF EXISTS `posts`;

CREATE TABLE `posts` (
  `id` varchar(36) NOT NULL,
  `title` varchar(160) NOT NULL,
  `content` text NOT NULL,
  `type` enum('alert', 'notification', 'announcement', 'update') NOT NULL,
  `authorUserId` char NOT NULL,
  `mediaUrls` json NULL,
  `mediaKeys` json NULL,
  `departmentIds` json NULL,
  `viewsCount` int NOT NULL DEFAULT '0',
  `likesCount` int NOT NULL DEFAULT '0',
  `commentsCount` int NOT NULL DEFAULT '0',
  `isActive` tinyint NOT NULL DEFAULT 1,
  `createdAt` timestamp(6) NOT NULL DEFAULT CURRENT_TIMESTAMP(6),
  `updatedAt` timestamp(6) NOT NULL DEFAULT CURRENT_TIMESTAMP(6) ON UPDATE CURRENT_TIMESTAMP(6),
  INDEX `IDX_post_createdAt` (`createdAt`),
  INDEX `IDX_post_author` (`authorUserId`),
  INDEX `IDX_post_type` (`type`),
  PRIMARY KEY (`id`)
) ENGINE = InnoDB;

-- End posts.sql

-- Begin revoked_tokens.sql
DROP TABLE IF EXISTS `revoked_tokens`;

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

-- End revoked_tokens.sql

-- Begin roles.sql
DROP TABLE IF EXISTS `roles`;

CREATE TABLE `roles` (
  `id` varchar(36) NOT NULL,
  `name` varchar(120) NOT NULL,
  `description` text NULL,
  `attendance` varchar(80) NULL,
  `exitProcess` varchar(80) NULL,
  `globalSettings` varchar(80) NULL,
  `onboarding` varchar(80) NULL,
  `payroll` varchar(80) NULL,
  `roll` varchar(80) NULL,
  `isActive` tinyint NOT NULL DEFAULT 1,
  `createdAt` timestamp(6) NOT NULL DEFAULT CURRENT_TIMESTAMP(6),
  `updatedAt` timestamp(6) NOT NULL DEFAULT CURRENT_TIMESTAMP(6) ON UPDATE CURRENT_TIMESTAMP(6),
  UNIQUE INDEX `IDX_648e3f5447f725579d7d4ffdfb` (`name`),
  PRIMARY KEY (`id`)
) ENGINE = InnoDB;

-- End roles.sql

-- Begin salary_components.sql
DROP TABLE IF EXISTS `salary_components`;

CREATE TABLE `salary_components` (
  `id` varchar(36) NOT NULL,
  `name` varchar(120) NOT NULL,
  `code` varchar(40) NULL,
  `description` text NULL,
  `type` enum('earning', 'deduction') NOT NULL DEFAULT 'earning',
  `calculationMethod` enum('fixed', 'percentage', 'formula') NOT NULL DEFAULT 'fixed',
  `amount` decimal(12, 2) NOT NULL DEFAULT '0.00',
  `percentage` decimal(5, 2) NOT NULL DEFAULT '0.00',
  `formula` varchar(1000) NULL,
  `taxable` tinyint NOT NULL DEFAULT 1,
  `preTax` tinyint NOT NULL DEFAULT 1,
  `dependsOnCodes` varchar(255) NULL,
  `sequence` int UNSIGNED NOT NULL DEFAULT '0',
  `isActive` tinyint NOT NULL DEFAULT 1,
  `createdAt` timestamp(6) NOT NULL DEFAULT CURRENT_TIMESTAMP(6),
  `updatedAt` timestamp(6) NOT NULL DEFAULT CURRENT_TIMESTAMP(6) ON UPDATE CURRENT_TIMESTAMP(6),
  INDEX `IDX_salary_component_sequence` (`sequence`),
  INDEX `IDX_salary_component_active` (`isActive`),
  INDEX `IDX_salary_component_type` (`type`),
  UNIQUE INDEX `IDX_123391473cbc0d7c42a7474f6f` (`code`),
  UNIQUE INDEX `UQ_salary_component_code` (`code`),
  UNIQUE INDEX `UQ_salary_component_name` (`name`),
  PRIMARY KEY (`id`)
) ENGINE = InnoDB;

-- End salary_components.sql

-- Begin schema.sql
DROP TABLE IF EXISTS `schema`;



-- End schema.sql

-- Begin separation_category.sql
DROP TABLE IF EXISTS `separation_category`;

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

-- End separation_category.sql

-- Begin separation_reason.sql
DROP TABLE IF EXISTS `separation_reason`;

CREATE TABLE `separation_reason` (
  `id` varchar(36) NOT NULL,
  `name` varchar(160) NOT NULL,
  `description` text NULL,
  `isActive` tinyint NOT NULL DEFAULT 1,
  `tenantId` char(36) NULL,
  `createdAt` timestamp(6) NOT NULL DEFAULT CURRENT_TIMESTAMP(6),
  `updatedAt` timestamp(6) NOT NULL DEFAULT CURRENT_TIMESTAMP(6) ON UPDATE CURRENT_TIMESTAMP(6),
  INDEX `IDX_separation_reason_tenantId` (`tenantId`),
  INDEX `IDX_separation_reason_isActive` (`isActive`),
  UNIQUE INDEX `UQ_separation_reason_name` (`name`),
  PRIMARY KEY (`id`)
) ENGINE = InnoDB;

-- End separation_reason.sql

-- Begin separation_task.sql
DROP TABLE IF EXISTS `separation_task`;

CREATE TABLE `separation_task` (
  `id` varchar(36) NOT NULL,
  `separationId` varchar(36) NOT NULL,
  `title` varchar(160) NOT NULL,
  `description` text NULL,
  `priority` enum('low', 'medium', 'high', 'critical') NOT NULL DEFAULT 'medium',
  `status` enum(
    'pending',
    'in_progress',
    'blocked',
    'completed',
    'canceled'
  ) NOT NULL DEFAULT 'pending',
  `assignedTo` int NULL,
  `dueDate` date NULL,
  `completedAt` timestamp NULL,
  `completedBy` int NULL,
  `remarks` text NULL,
  `isActive` tinyint NOT NULL DEFAULT 1,
  `createdAt` timestamp(6) NOT NULL DEFAULT CURRENT_TIMESTAMP(6),
  `updatedAt` timestamp(6) NOT NULL DEFAULT CURRENT_TIMESTAMP(6) ON UPDATE CURRENT_TIMESTAMP(6),
  INDEX `IDX_separation_task_dueDate` (`dueDate`),
  INDEX `IDX_separation_task_assignedTo` (`assignedTo`),
  INDEX `IDX_separation_task_status` (`status`),
  INDEX `IDX_separation_task_separationId` (`separationId`),
  PRIMARY KEY (`id`)
) ENGINE = InnoDB;

-- End separation_task.sql

-- Begin separation.sql
DROP TABLE IF EXISTS `separation`;

CREATE TABLE `separation` (
  `id` varchar(36) NOT NULL,
  `employeeId` char NOT NULL,
  `managerId` char NULL,
  `intendedDate` date NOT NULL,
  `intendedLastWorkingDate` date NOT NULL,
  `approvedLastWorkingDate` date NULL,
  `status` enum(
    'draft',
    'submitted',
    'approved',
    'rejected',
    'withdrawn',
    'finalized'
  ) NOT NULL DEFAULT 'draft',
  `reasonId` char(36) NULL,
  `reasonNote` text NULL,
  `noticePeriodDays` int NULL,
  `noticePeriodStartDate` date NULL,
  `noticePeriodEndDate` date NULL,
  `assetStatus` enum('pending', 'cleared', 'hold', 'not_applicable') NOT NULL DEFAULT 'pending',
  `changedBy` char NULL,
  `changedAt` timestamp NULL,
  `remarks` text NULL,
  `finalizedBy` int NULL,
  `finalizedAt` timestamp NULL,
  `isActive` tinyint NOT NULL DEFAULT 1,
  `tenantId` char(36) NULL,
  `createdAt` timestamp(6) NOT NULL DEFAULT CURRENT_TIMESTAMP(6),
  `updatedAt` timestamp(6) NOT NULL DEFAULT CURRENT_TIMESTAMP(6) ON UPDATE CURRENT_TIMESTAMP(6),
  INDEX `IDX_separation_noticePeriodEndDate` (`noticePeriodEndDate`),
  INDEX `IDX_separation_reasonId` (`reasonId`),
  INDEX `IDX_separation_status` (`status`),
  INDEX `IDX_separation_managerId` (`managerId`),
  INDEX `IDX_separation_employeeId` (`employeeId`),
  PRIMARY KEY (`id`)
) ENGINE = InnoDB;

-- End separation.sql

-- Begin shifts.sql
DROP TABLE IF EXISTS `shifts`;

CREATE TABLE `shifts` (
  `id` varchar(36) NOT NULL,
  `name` varchar(120) NOT NULL,
  `code` varchar(40) NULL,
  `description` text NULL,
  `startTime` time NOT NULL,
  `endTime` time NOT NULL,
  `crossMidnight` tinyint NOT NULL DEFAULT 0,
  `breakMinutes` int UNSIGNED NOT NULL DEFAULT '0',
  `totalMinutes` int UNSIGNED NOT NULL DEFAULT '0',
  `graceLateMinutes` int UNSIGNED NOT NULL DEFAULT '0',
  `graceEarlyMinutes` int UNSIGNED NOT NULL DEFAULT '0',
  `timezone` varchar(64) NULL,
  `isActive` tinyint NOT NULL DEFAULT 1,
  `createdAt` timestamp(6) NOT NULL DEFAULT CURRENT_TIMESTAMP(6),
  `updatedAt` timestamp(6) NOT NULL DEFAULT CURRENT_TIMESTAMP(6) ON UPDATE CURRENT_TIMESTAMP(6),
  INDEX `IDX_shift_timezone` (`timezone`),
  INDEX `IDX_shift_isActive` (`isActive`),
  UNIQUE INDEX `IDX_afa68167f7aeb87bc93ab8d906` (`code`),
  UNIQUE INDEX `UQ_shift_code` (`code`),
  UNIQUE INDEX `UQ_shift_name` (`name`),
  PRIMARY KEY (`id`)
) ENGINE = InnoDB;

-- End shifts.sql

-- Begin templates.sql
DROP TABLE IF EXISTS `templates`;

CREATE TABLE `templates` (
  `id` varchar(36) NOT NULL,
  `name` varchar(160) NOT NULL,
  `code` varchar(60) NOT NULL,
  `category` enum('Email', 'SMS', 'OTP', 'Document', 'Other') NOT NULL,
  `format` enum('text', 'html', 'markdown') NOT NULL DEFAULT 'text',
  `content` text NOT NULL,
  `tags` json NULL,
  `requiredPlaceholders` json NULL,
  `ownerUserId` char NULL,
  `isActive` tinyint NOT NULL DEFAULT 1,
  `createdAt` timestamp(6) NOT NULL DEFAULT CURRENT_TIMESTAMP(6),
  `updatedAt` timestamp(6) NOT NULL DEFAULT CURRENT_TIMESTAMP(6) ON UPDATE CURRENT_TIMESTAMP(6),
  INDEX `IDX_template_isActive` (`isActive`),
  INDEX `IDX_template_owner` (`ownerUserId`),
  INDEX `IDX_template_category` (`category`),
  UNIQUE INDEX `UQ_template_code` (`code`),
  PRIMARY KEY (`id`)
) ENGINE = InnoDB;

-- End templates.sql

-- Begin users.sql
DROP TABLE IF EXISTS `users`;

CREATE TABLE `users` (
  `id` varchar(36) NOT NULL,
  `email` varchar(160) NOT NULL,
  `phone` varchar(20) NULL,
  `role` enum('admin', 'manager', 'employee', 'user', 'hr') NOT NULL DEFAULT 'user',
  `passwordHash` varchar(255) NOT NULL,
  `isEmailVerified` tinyint NOT NULL DEFAULT 0,
  `isPhoneVerified` tinyint NOT NULL DEFAULT 0,
  `twoFactorEnabled` tinyint NOT NULL DEFAULT 0,
  `twoFactorMethod` enum('email', 'sms', 'all') NULL,
  `lastLoginAt` timestamp NULL,
  `isActive` tinyint NOT NULL DEFAULT 1,
  `tokenVersion` int NOT NULL DEFAULT '0',
  `createdAt` timestamp(6) NOT NULL DEFAULT CURRENT_TIMESTAMP(6),
  `updatedAt` timestamp(6) NOT NULL DEFAULT CURRENT_TIMESTAMP(6) ON UPDATE CURRENT_TIMESTAMP(6),
  `employeeId` varchar(36) NULL,
  INDEX `IDX_user_isActive` (`isActive`),
  INDEX `IDX_user_role` (`role`),
  INDEX `IDX_user_email` (`email`),
  UNIQUE INDEX `IDX_97672ac88f789774dd47f7c8be` (`email`),
  UNIQUE INDEX `UQ_user_email` (`email`),
  PRIMARY KEY (`id`)
) ENGINE = InnoDB;

-- End users.sql

