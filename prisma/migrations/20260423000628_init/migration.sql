SET FOREIGN_KEY_CHECKS=0;
-- CreateTable
CREATE TABLE `member` (
    `id` VARCHAR(36) NOT NULL,
    `account` VARCHAR(50) NOT NULL,
    `password` VARCHAR(255) NOT NULL,
    `email` VARCHAR(100) NOT NULL,
    `name` VARCHAR(100) NULL,
    `phone` VARCHAR(30) NULL,
    `avatarUrl` VARCHAR(700) NULL,
    `role` ENUM('CUSTOMER', 'ADMIN') NOT NULL,
    `status` ENUM('ACTIVE', 'DISABLED') NOT NULL DEFAULT 'ACTIVE',
    `createdAt` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
    `updatedAt` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),

    UNIQUE INDEX `member_account_key`(`account`),
    UNIQUE INDEX `member_email_key`(`email`),
    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `carcategory` (
    `id` VARCHAR(36) NOT NULL,
    `name` VARCHAR(50) NOT NULL,
    `slug` VARCHAR(80) NOT NULL,
    `description` TEXT NULL,
    `imageUrl` VARCHAR(700) NULL,
    `displayOrder` INTEGER NOT NULL DEFAULT 0,
    `createdAt` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
    `updatedAt` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),

    UNIQUE INDEX `carcategory_name_key`(`name`),
    UNIQUE INDEX `carcategory_slug_key`(`slug`),
    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `car` (
    `id` VARCHAR(36) NOT NULL,
    `categoryId` VARCHAR(36) NOT NULL,
    `modelName` VARCHAR(120) NOT NULL,
    `slug` VARCHAR(140) NOT NULL,
    `shortDescription` VARCHAR(255) NULL,
    `description` TEXT NULL,
    `primaryImageUrl` VARCHAR(700) NOT NULL,
    `year` INTEGER NULL,
    `color` VARCHAR(50) NULL,
    `engine` VARCHAR(80) NULL,
    `transmission` ENUM('MANUAL', 'AUTOMATIC') NOT NULL,
    `fuelType` ENUM('PETROL', 'DIESEL', 'HYBRID', 'ELECTRIC') NOT NULL,
    `seats` INTEGER NOT NULL,
    `doors` INTEGER NOT NULL,
    `luggage` INTEGER NOT NULL,
    `dailyRate` DECIMAL(10, 2) NOT NULL,
    `weeklyRate` DECIMAL(10, 2) NULL,
    `monthlyRate` DECIMAL(10, 2) NULL,
    `depositAmount` DECIMAL(10, 2) NOT NULL,
    `minimumAge` INTEGER NOT NULL,
    `mileagePolicyText` VARCHAR(255) NULL,
    `fuelPolicyText` VARCHAR(255) NULL,
    `insuranceNote` VARCHAR(255) NULL,
    `driverLicenseRequirement` VARCHAR(255) NULL,
    `amenitiesJson` JSON NULL,
    `featured` BOOLEAN NOT NULL DEFAULT false,
    `sortOrder` INTEGER NOT NULL DEFAULT 0,
    `status` ENUM('AVAILABLE', 'UNAVAILABLE', 'MAINTENANCE') NOT NULL DEFAULT 'AVAILABLE',
    `createdAt` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
    `updatedAt` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),

    UNIQUE INDEX `car_slug_key`(`slug`),
    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `carimage` (
    `id` VARCHAR(36) NOT NULL,
    `carId` VARCHAR(36) NOT NULL,
    `imageUrl` VARCHAR(700) NOT NULL,
    `altText` VARCHAR(120) NULL,
    `sortOrder` INTEGER NOT NULL DEFAULT 0,
    `createdAt` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
    `updatedAt` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),

    INDEX `carimage_carId_sortOrder_idx`(`carId`, `sortOrder`),
    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `location` (
    `id` VARCHAR(36) NOT NULL,
    `name` VARCHAR(120) NOT NULL,
    `slug` VARCHAR(140) NOT NULL,
    `cityName` VARCHAR(80) NOT NULL,
    `description` TEXT NULL,
    `shortNote` VARCHAR(255) NULL,
    `imageUrl` VARCHAR(700) NULL,
    `isAirport` BOOLEAN NOT NULL DEFAULT false,
    `airportName` VARCHAR(120) NULL,
    `airportCode` VARCHAR(10) NULL,
    `address` VARCHAR(255) NULL,
    `displayOrder` INTEGER NOT NULL DEFAULT 0,
    `status` ENUM('ACTIVE', 'INACTIVE') NOT NULL DEFAULT 'ACTIVE',
    `createdAt` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
    `updatedAt` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),

    UNIQUE INDEX `location_name_key`(`name`),
    UNIQUE INDEX `location_slug_key`(`slug`),
    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `booking` (
    `id` VARCHAR(36) NOT NULL,
    `bookingCode` VARCHAR(30) NOT NULL,
    `memberId` VARCHAR(36) NOT NULL,
    `carId` VARCHAR(36) NOT NULL,
    `pickupLocationId` VARCHAR(36) NOT NULL,
    `dropoffLocationId` VARCHAR(36) NOT NULL,
    `pickupDate` DATETIME(3) NOT NULL,
    `returnDate` DATETIME(3) NOT NULL,
    `totalDays` INTEGER NOT NULL,
    `oneWay` BOOLEAN NOT NULL DEFAULT false,
    `rateType` ENUM('DAILY', 'WEEKLY', 'MONTHLY') NOT NULL DEFAULT 'DAILY',
    `rateAmount` DECIMAL(10, 2) NOT NULL,
    `totalPrice` DECIMAL(10, 2) NOT NULL,
    `depositAmount` DECIMAL(10, 2) NOT NULL,
    `customerNameSnapshot` VARCHAR(100) NOT NULL,
    `customerEmailSnapshot` VARCHAR(100) NOT NULL,
    `customerPhoneSnapshot` VARCHAR(30) NULL,
    `customerMessage` TEXT NULL,
    `adminNotes` TEXT NULL,
    `status` ENUM('PENDING', 'CONFIRMED', 'ACTIVE', 'COMPLETED', 'CANCELLED') NOT NULL DEFAULT 'PENDING',
    `createdAt` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
    `updatedAt` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),

    UNIQUE INDEX `booking_bookingCode_key`(`bookingCode`),
    INDEX `booking_memberId_status_idx`(`memberId`, `status`),
    INDEX `booking_carId_status_idx`(`carId`, `status`),
    INDEX `booking_pickupLocationId_idx`(`pickupLocationId`),
    INDEX `booking_dropoffLocationId_idx`(`dropoffLocationId`),
    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `service` (
    `id` VARCHAR(36) NOT NULL,
    `title` VARCHAR(120) NOT NULL,
    `slug` VARCHAR(140) NOT NULL,
    `description` TEXT NOT NULL,
    `iconUrl` VARCHAR(700) NULL,
    `imageUrl` VARCHAR(700) NULL,
    `benefitsJson` JSON NULL,
    `displayOrder` INTEGER NOT NULL DEFAULT 0,
    `status` ENUM('ACTIVE', 'INACTIVE') NOT NULL DEFAULT 'ACTIVE',
    `createdAt` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
    `updatedAt` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),

    UNIQUE INDEX `service_slug_key`(`slug`),
    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `faq` (
    `id` VARCHAR(36) NOT NULL,
    `question` VARCHAR(255) NOT NULL,
    `answer` TEXT NOT NULL,
    `category` ENUM('BOOKING', 'DOCUMENTS', 'PAYMENT', 'INSURANCE', 'AIRPORT_PICKUP') NOT NULL,
    `displayOrder` INTEGER NOT NULL DEFAULT 0,
    `status` ENUM('ACTIVE', 'INACTIVE') NOT NULL DEFAULT 'ACTIVE',
    `createdAt` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
    `updatedAt` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),

    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `testimonial` (
    `id` VARCHAR(36) NOT NULL,
    `customerName` VARCHAR(100) NOT NULL,
    `photoUrl` VARCHAR(700) NULL,
    `travelerType` VARCHAR(80) NOT NULL,
    `rating` INTEGER NOT NULL,
    `quote` TEXT NOT NULL,
    `displayOrder` INTEGER NOT NULL DEFAULT 0,
    `status` ENUM('ACTIVE', 'INACTIVE') NOT NULL DEFAULT 'ACTIVE',
    `createdAt` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
    `updatedAt` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),

    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `article` (
    `id` VARCHAR(36) NOT NULL,
    `title` VARCHAR(180) NOT NULL,
    `slug` VARCHAR(200) NOT NULL,
    `featuredImageUrl` VARCHAR(700) NOT NULL,
    `category` ENUM('DRIVING_GUIDE', 'AIRPORT_RENTAL', 'ROAD_TRIP', 'TRAVEL_TIPS', 'BUSINESS_TRAVEL') NOT NULL,
    `excerpt` TEXT NOT NULL,
    `contentJson` JSON NOT NULL,
    `tagsJson` JSON NULL,
    `estimatedReadTime` INTEGER NOT NULL,
    `publishDate` DATETIME(3) NULL,
    `status` ENUM('DRAFT', 'PUBLISHED') NOT NULL DEFAULT 'DRAFT',
    `createdAt` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
    `updatedAt` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),

    UNIQUE INDEX `article_slug_key`(`slug`),
    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `contactinquiry` (
    `id` VARCHAR(36) NOT NULL,
    `name` VARCHAR(100) NOT NULL,
    `email` VARCHAR(100) NOT NULL,
    `phone` VARCHAR(30) NULL,
    `subject` VARCHAR(150) NOT NULL,
    `message` TEXT NOT NULL,
    `status` ENUM('UNREAD', 'READ') NOT NULL DEFAULT 'UNREAD',
    `createdAt` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
    `updatedAt` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),

    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- AddForeignKey
ALTER TABLE `car` ADD CONSTRAINT `car_categoryId_fkey` FOREIGN KEY (`categoryId`) REFERENCES `carcategory`(`id`) ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `carimage` ADD CONSTRAINT `carimage_carId_fkey` FOREIGN KEY (`carId`) REFERENCES `car`(`id`) ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `booking` ADD CONSTRAINT `booking_memberId_fkey` FOREIGN KEY (`memberId`) REFERENCES `member`(`id`) ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `booking` ADD CONSTRAINT `booking_carId_fkey` FOREIGN KEY (`carId`) REFERENCES `car`(`id`) ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `booking` ADD CONSTRAINT `booking_pickupLocationId_fkey` FOREIGN KEY (`pickupLocationId`) REFERENCES `location`(`id`) ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `booking` ADD CONSTRAINT `booking_dropoffLocationId_fkey` FOREIGN KEY (`dropoffLocationId`) REFERENCES `location`(`id`) ON DELETE RESTRICT ON UPDATE CASCADE;
SET FOREIGN_KEY_CHECKS=1;