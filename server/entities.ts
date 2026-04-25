import { PrismaClient, Prisma } from '../prisma-generated/client';
import {
  article, 
  article_uniqueKey, 
  article_without_PKs, 
  booking, 
  booking_uniqueKey, 
  booking_without_PKs, 
  car, 
  car_uniqueKey, 
  car_without_PKs, 
  carcategory, 
  carcategory_uniqueKey, 
  carcategory_without_PKs, 
  carimage, 
  carimage_uniqueKey, 
  carimage_without_PKs, 
  contactinquiry, 
  contactinquiry_uniqueKey, 
  contactinquiry_without_PKs, 
  faq, 
  faq_uniqueKey, 
  faq_without_PKs, 
  filtered_article, 
  filtered_booking, 
  filtered_car, 
  filtered_carcategory, 
  filtered_carimage, 
  filtered_contactinquiry, 
  filtered_faq, 
  filtered_location, 
  filtered_member, 
  filtered_service, 
  filtered_testimonial, 
  location, 
  location_uniqueKey, 
  location_without_PKs, 
  member, 
  member_uniqueKey, 
  member_without_PKs, 
  service, 
  service_uniqueKey, 
  service_without_PKs, 
  testimonial, 
  testimonial_uniqueKey, 
  testimonial_without_PKs,
  Entities
} from './entities.type';

export const prisma = new PrismaClient();

export const default_entities: Entities = {
  member: {
    /**
        * 创建member记录
        * @param data 包含所有字段的数据 (包括手动设置的主键)
        * @returns 创建的记录或null
        */
        Create: async (data: member): Promise<member | null> => {
            try {
                return await prisma.member.create({
                    data: data 
                });
            } catch (error) {
                console.error(`Error creating member:`, error);
                return null;
            }
        },

    /**
        * 根据主键获取记录
        * @param args 主键参数
        * @returns 记录或null
        */
        Get: async (args: member_uniqueKey): Promise<member | null> => {
            try {
                return await prisma.member.findUnique({
                    where: { id: args.id },
                });
            } catch (error) {
                console.error(`Error getting member:`, error);
                return null;
            }
        },

    /**
        * 获取所有记录
        * @param args 可选筛选条件 (类型: filtered_member)
        * @returns 记录数组
        */
        GetAll: async (args?: filtered_member): Promise<member[]> => {
            try {
                return await prisma.member.findMany({
                    where: args as any, 
                });
            } catch (error) {
                console.error(`Error getting all member:`, error);
                return [];
            }
        },

    /**
        * 分页获取记录
        * @param pageNumber 页码 (默认 1)
        * @param pageSize 每页大小 (默认 10)
        * @param args 可选筛选条件 (类型: filtered_member)
        * @returns 分页记录数组
        */
        GetPage: async (
            pageNumber: number = 1,
            pageSize: number = 10,
            args?: filtered_member
        ): Promise<member[]> => {
            try {
                const skip = (pageNumber - 1) * pageSize;
                return await prisma.member.findMany({
                    where: args as any, 
                    skip,
                    take: pageSize,
                });
            } catch (error) {
                console.error(`Error getting paged member:`, error);
                return [];
            }
        },

    /**
        * 统计记录数
        * @param args 可选筛选条件 (类型: filtered_member)
        * @returns 记录数量
        */
        Count: async (args?: filtered_member): Promise<number> => {
            try {
                return await prisma.member.count({
                    where: args as any, 
                });
            } catch (error) {
                console.error(`Error counting member:`, error);
                return 0;
            }
        },

    /**
        * 更新记录
        * @param args 包含主键 (where) 和更新数据 (data)
        * @returns 更新后的记录或null
        */
        Update: async (args: { where: member_uniqueKey; data: member_without_PKs }): Promise<member | null> => {
            try {
                return await prisma.member.update({
                    where: { id: args.where.id },
                    data: args.data 
                });
            } catch (error) {
                console.error(`Error updating member:`, error);
                return null;
            }
        },

    /**
        * 删除记录
        * @param args 主键参数
        * @returns 删除的记录或null
        */
        Delete: async (args: member_uniqueKey): Promise<member | null> => {
            try {
                return await prisma.member.delete({
                    where: { id: args.id },
                });
            } catch (error) {
                console.error(`Error deleting member:`, error);
                return null;
            }
        },  },
  carcategory: {
    /**
        * 创建carcategory记录
        * @param data 包含所有字段的数据 (包括手动设置的主键)
        * @returns 创建的记录或null
        */
        Create: async (data: carcategory): Promise<carcategory | null> => {
            try {
                return await prisma.carcategory.create({
                    data: data 
                });
            } catch (error) {
                console.error(`Error creating carcategory:`, error);
                return null;
            }
        },

    /**
        * 根据主键获取记录
        * @param args 主键参数
        * @returns 记录或null
        */
        Get: async (args: carcategory_uniqueKey): Promise<carcategory | null> => {
            try {
                return await prisma.carcategory.findUnique({
                    where: { id: args.id },
                });
            } catch (error) {
                console.error(`Error getting carcategory:`, error);
                return null;
            }
        },

    /**
        * 获取所有记录
        * @param args 可选筛选条件 (类型: filtered_carcategory)
        * @returns 记录数组
        */
        GetAll: async (args?: filtered_carcategory): Promise<carcategory[]> => {
            try {
                return await prisma.carcategory.findMany({
                    where: args as any, 
                });
            } catch (error) {
                console.error(`Error getting all carcategory:`, error);
                return [];
            }
        },

    /**
        * 分页获取记录
        * @param pageNumber 页码 (默认 1)
        * @param pageSize 每页大小 (默认 10)
        * @param args 可选筛选条件 (类型: filtered_carcategory)
        * @returns 分页记录数组
        */
        GetPage: async (
            pageNumber: number = 1,
            pageSize: number = 10,
            args?: filtered_carcategory
        ): Promise<carcategory[]> => {
            try {
                const skip = (pageNumber - 1) * pageSize;
                return await prisma.carcategory.findMany({
                    where: args as any, 
                    skip,
                    take: pageSize,
                });
            } catch (error) {
                console.error(`Error getting paged carcategory:`, error);
                return [];
            }
        },

    /**
        * 统计记录数
        * @param args 可选筛选条件 (类型: filtered_carcategory)
        * @returns 记录数量
        */
        Count: async (args?: filtered_carcategory): Promise<number> => {
            try {
                return await prisma.carcategory.count({
                    where: args as any, 
                });
            } catch (error) {
                console.error(`Error counting carcategory:`, error);
                return 0;
            }
        },

    /**
        * 更新记录
        * @param args 包含主键 (where) 和更新数据 (data)
        * @returns 更新后的记录或null
        */
        Update: async (args: { where: carcategory_uniqueKey; data: carcategory_without_PKs }): Promise<carcategory | null> => {
            try {
                return await prisma.carcategory.update({
                    where: { id: args.where.id },
                    data: args.data 
                });
            } catch (error) {
                console.error(`Error updating carcategory:`, error);
                return null;
            }
        },

    /**
        * 删除记录
        * @param args 主键参数
        * @returns 删除的记录或null
        */
        Delete: async (args: carcategory_uniqueKey): Promise<carcategory | null> => {
            try {
                return await prisma.carcategory.delete({
                    where: { id: args.id },
                });
            } catch (error) {
                console.error(`Error deleting carcategory:`, error);
                return null;
            }
        },  },
  car: {
    /**
        * 创建car记录
        * @param data 包含所有字段的数据 (包括手动设置的主键)
        * @returns 创建的记录或null
        */
        Create: async (data: car): Promise<car | null> => {
            try {
                return await prisma.car.create({
                    data: data 
                });
            } catch (error) {
                console.error(`Error creating car:`, error);
                return null;
            }
        },

    /**
        * 根据主键获取记录
        * @param args 主键参数
        * @returns 记录或null
        */
        Get: async (args: car_uniqueKey): Promise<car | null> => {
            try {
                return await prisma.car.findUnique({
                    where: { id: args.id },
                });
            } catch (error) {
                console.error(`Error getting car:`, error);
                return null;
            }
        },

    /**
        * 获取所有记录
        * @param args 可选筛选条件 (类型: filtered_car)
        * @returns 记录数组
        */
        GetAll: async (args?: filtered_car): Promise<car[]> => {
            try {
                return await prisma.car.findMany({
                    where: args as any, 
                });
            } catch (error) {
                console.error(`Error getting all car:`, error);
                return [];
            }
        },

    /**
        * 分页获取记录
        * @param pageNumber 页码 (默认 1)
        * @param pageSize 每页大小 (默认 10)
        * @param args 可选筛选条件 (类型: filtered_car)
        * @returns 分页记录数组
        */
        GetPage: async (
            pageNumber: number = 1,
            pageSize: number = 10,
            args?: filtered_car
        ): Promise<car[]> => {
            try {
                const skip = (pageNumber - 1) * pageSize;
                return await prisma.car.findMany({
                    where: args as any, 
                    skip,
                    take: pageSize,
                });
            } catch (error) {
                console.error(`Error getting paged car:`, error);
                return [];
            }
        },

    /**
        * 统计记录数
        * @param args 可选筛选条件 (类型: filtered_car)
        * @returns 记录数量
        */
        Count: async (args?: filtered_car): Promise<number> => {
            try {
                return await prisma.car.count({
                    where: args as any, 
                });
            } catch (error) {
                console.error(`Error counting car:`, error);
                return 0;
            }
        },

    /**
        * 更新记录
        * @param args 包含主键 (where) 和更新数据 (data)
        * @returns 更新后的记录或null
        */
        Update: async (args: { where: car_uniqueKey; data: car_without_PKs }): Promise<car | null> => {
            try {
                return await prisma.car.update({
                    where: { id: args.where.id },
                    data: args.data 
                });
            } catch (error) {
                console.error(`Error updating car:`, error);
                return null;
            }
        },

    /**
        * 删除记录
        * @param args 主键参数
        * @returns 删除的记录或null
        */
        Delete: async (args: car_uniqueKey): Promise<car | null> => {
            try {
                return await prisma.car.delete({
                    where: { id: args.id },
                });
            } catch (error) {
                console.error(`Error deleting car:`, error);
                return null;
            }
        },  },
  carimage: {
    /**
        * 创建carimage记录
        * @param data 包含所有字段的数据 (包括手动设置的主键)
        * @returns 创建的记录或null
        */
        Create: async (data: carimage): Promise<carimage | null> => {
            try {
                return await prisma.carimage.create({
                    data: data 
                });
            } catch (error) {
                console.error(`Error creating carimage:`, error);
                return null;
            }
        },

    /**
        * 根据主键获取记录
        * @param args 主键参数
        * @returns 记录或null
        */
        Get: async (args: carimage_uniqueKey): Promise<carimage | null> => {
            try {
                return await prisma.carimage.findUnique({
                    where: { id: args.id },
                });
            } catch (error) {
                console.error(`Error getting carimage:`, error);
                return null;
            }
        },

    /**
        * 获取所有记录
        * @param args 可选筛选条件 (类型: filtered_carimage)
        * @returns 记录数组
        */
        GetAll: async (args?: filtered_carimage): Promise<carimage[]> => {
            try {
                return await prisma.carimage.findMany({
                    where: args as any, 
                });
            } catch (error) {
                console.error(`Error getting all carimage:`, error);
                return [];
            }
        },

    /**
        * 分页获取记录
        * @param pageNumber 页码 (默认 1)
        * @param pageSize 每页大小 (默认 10)
        * @param args 可选筛选条件 (类型: filtered_carimage)
        * @returns 分页记录数组
        */
        GetPage: async (
            pageNumber: number = 1,
            pageSize: number = 10,
            args?: filtered_carimage
        ): Promise<carimage[]> => {
            try {
                const skip = (pageNumber - 1) * pageSize;
                return await prisma.carimage.findMany({
                    where: args as any, 
                    skip,
                    take: pageSize,
                });
            } catch (error) {
                console.error(`Error getting paged carimage:`, error);
                return [];
            }
        },

    /**
        * 统计记录数
        * @param args 可选筛选条件 (类型: filtered_carimage)
        * @returns 记录数量
        */
        Count: async (args?: filtered_carimage): Promise<number> => {
            try {
                return await prisma.carimage.count({
                    where: args as any, 
                });
            } catch (error) {
                console.error(`Error counting carimage:`, error);
                return 0;
            }
        },

    /**
        * 更新记录
        * @param args 包含主键 (where) 和更新数据 (data)
        * @returns 更新后的记录或null
        */
        Update: async (args: { where: carimage_uniqueKey; data: carimage_without_PKs }): Promise<carimage | null> => {
            try {
                return await prisma.carimage.update({
                    where: { id: args.where.id },
                    data: args.data 
                });
            } catch (error) {
                console.error(`Error updating carimage:`, error);
                return null;
            }
        },

    /**
        * 删除记录
        * @param args 主键参数
        * @returns 删除的记录或null
        */
        Delete: async (args: carimage_uniqueKey): Promise<carimage | null> => {
            try {
                return await prisma.carimage.delete({
                    where: { id: args.id },
                });
            } catch (error) {
                console.error(`Error deleting carimage:`, error);
                return null;
            }
        },  },
  location: {
    /**
        * 创建location记录
        * @param data 包含所有字段的数据 (包括手动设置的主键)
        * @returns 创建的记录或null
        */
        Create: async (data: location): Promise<location | null> => {
            try {
                return await prisma.location.create({
                    data: data 
                });
            } catch (error) {
                console.error(`Error creating location:`, error);
                return null;
            }
        },

    /**
        * 根据主键获取记录
        * @param args 主键参数
        * @returns 记录或null
        */
        Get: async (args: location_uniqueKey): Promise<location | null> => {
            try {
                return await prisma.location.findUnique({
                    where: { id: args.id },
                });
            } catch (error) {
                console.error(`Error getting location:`, error);
                return null;
            }
        },

    /**
        * 获取所有记录
        * @param args 可选筛选条件 (类型: filtered_location)
        * @returns 记录数组
        */
        GetAll: async (args?: filtered_location): Promise<location[]> => {
            try {
                return await prisma.location.findMany({
                    where: args as any, 
                });
            } catch (error) {
                console.error(`Error getting all location:`, error);
                return [];
            }
        },

    /**
        * 分页获取记录
        * @param pageNumber 页码 (默认 1)
        * @param pageSize 每页大小 (默认 10)
        * @param args 可选筛选条件 (类型: filtered_location)
        * @returns 分页记录数组
        */
        GetPage: async (
            pageNumber: number = 1,
            pageSize: number = 10,
            args?: filtered_location
        ): Promise<location[]> => {
            try {
                const skip = (pageNumber - 1) * pageSize;
                return await prisma.location.findMany({
                    where: args as any, 
                    skip,
                    take: pageSize,
                });
            } catch (error) {
                console.error(`Error getting paged location:`, error);
                return [];
            }
        },

    /**
        * 统计记录数
        * @param args 可选筛选条件 (类型: filtered_location)
        * @returns 记录数量
        */
        Count: async (args?: filtered_location): Promise<number> => {
            try {
                return await prisma.location.count({
                    where: args as any, 
                });
            } catch (error) {
                console.error(`Error counting location:`, error);
                return 0;
            }
        },

    /**
        * 更新记录
        * @param args 包含主键 (where) 和更新数据 (data)
        * @returns 更新后的记录或null
        */
        Update: async (args: { where: location_uniqueKey; data: location_without_PKs }): Promise<location | null> => {
            try {
                return await prisma.location.update({
                    where: { id: args.where.id },
                    data: args.data 
                });
            } catch (error) {
                console.error(`Error updating location:`, error);
                return null;
            }
        },

    /**
        * 删除记录
        * @param args 主键参数
        * @returns 删除的记录或null
        */
        Delete: async (args: location_uniqueKey): Promise<location | null> => {
            try {
                return await prisma.location.delete({
                    where: { id: args.id },
                });
            } catch (error) {
                console.error(`Error deleting location:`, error);
                return null;
            }
        },  },
  booking: {
    /**
        * 创建booking记录
        * @param data 包含所有字段的数据 (包括手动设置的主键)
        * @returns 创建的记录或null
        */
        Create: async (data: booking): Promise<booking | null> => {
            try {
                return await prisma.booking.create({
                    data: data 
                });
            } catch (error) {
                console.error(`Error creating booking:`, error);
                return null;
            }
        },

    /**
        * 根据主键获取记录
        * @param args 主键参数
        * @returns 记录或null
        */
        Get: async (args: booking_uniqueKey): Promise<booking | null> => {
            try {
                return await prisma.booking.findUnique({
                    where: { id: args.id },
                });
            } catch (error) {
                console.error(`Error getting booking:`, error);
                return null;
            }
        },

    /**
        * 获取所有记录
        * @param args 可选筛选条件 (类型: filtered_booking)
        * @returns 记录数组
        */
        GetAll: async (args?: filtered_booking): Promise<booking[]> => {
            try {
                return await prisma.booking.findMany({
                    where: args as any, 
                });
            } catch (error) {
                console.error(`Error getting all booking:`, error);
                return [];
            }
        },

    /**
        * 分页获取记录
        * @param pageNumber 页码 (默认 1)
        * @param pageSize 每页大小 (默认 10)
        * @param args 可选筛选条件 (类型: filtered_booking)
        * @returns 分页记录数组
        */
        GetPage: async (
            pageNumber: number = 1,
            pageSize: number = 10,
            args?: filtered_booking
        ): Promise<booking[]> => {
            try {
                const skip = (pageNumber - 1) * pageSize;
                return await prisma.booking.findMany({
                    where: args as any, 
                    skip,
                    take: pageSize,
                });
            } catch (error) {
                console.error(`Error getting paged booking:`, error);
                return [];
            }
        },

    /**
        * 统计记录数
        * @param args 可选筛选条件 (类型: filtered_booking)
        * @returns 记录数量
        */
        Count: async (args?: filtered_booking): Promise<number> => {
            try {
                return await prisma.booking.count({
                    where: args as any, 
                });
            } catch (error) {
                console.error(`Error counting booking:`, error);
                return 0;
            }
        },

    /**
        * 更新记录
        * @param args 包含主键 (where) 和更新数据 (data)
        * @returns 更新后的记录或null
        */
        Update: async (args: { where: booking_uniqueKey; data: booking_without_PKs }): Promise<booking | null> => {
            try {
                return await prisma.booking.update({
                    where: { id: args.where.id },
                    data: args.data 
                });
            } catch (error) {
                console.error(`Error updating booking:`, error);
                return null;
            }
        },

    /**
        * 删除记录
        * @param args 主键参数
        * @returns 删除的记录或null
        */
        Delete: async (args: booking_uniqueKey): Promise<booking | null> => {
            try {
                return await prisma.booking.delete({
                    where: { id: args.id },
                });
            } catch (error) {
                console.error(`Error deleting booking:`, error);
                return null;
            }
        },  },
  service: {
    /**
        * 创建service记录
        * @param data 包含所有字段的数据 (包括手动设置的主键)
        * @returns 创建的记录或null
        */
        Create: async (data: service): Promise<service | null> => {
            try {
                return await prisma.service.create({
                    data: data 
                });
            } catch (error) {
                console.error(`Error creating service:`, error);
                return null;
            }
        },

    /**
        * 根据主键获取记录
        * @param args 主键参数
        * @returns 记录或null
        */
        Get: async (args: service_uniqueKey): Promise<service | null> => {
            try {
                return await prisma.service.findUnique({
                    where: { id: args.id },
                });
            } catch (error) {
                console.error(`Error getting service:`, error);
                return null;
            }
        },

    /**
        * 获取所有记录
        * @param args 可选筛选条件 (类型: filtered_service)
        * @returns 记录数组
        */
        GetAll: async (args?: filtered_service): Promise<service[]> => {
            try {
                return await prisma.service.findMany({
                    where: args as any, 
                });
            } catch (error) {
                console.error(`Error getting all service:`, error);
                return [];
            }
        },

    /**
        * 分页获取记录
        * @param pageNumber 页码 (默认 1)
        * @param pageSize 每页大小 (默认 10)
        * @param args 可选筛选条件 (类型: filtered_service)
        * @returns 分页记录数组
        */
        GetPage: async (
            pageNumber: number = 1,
            pageSize: number = 10,
            args?: filtered_service
        ): Promise<service[]> => {
            try {
                const skip = (pageNumber - 1) * pageSize;
                return await prisma.service.findMany({
                    where: args as any, 
                    skip,
                    take: pageSize,
                });
            } catch (error) {
                console.error(`Error getting paged service:`, error);
                return [];
            }
        },

    /**
        * 统计记录数
        * @param args 可选筛选条件 (类型: filtered_service)
        * @returns 记录数量
        */
        Count: async (args?: filtered_service): Promise<number> => {
            try {
                return await prisma.service.count({
                    where: args as any, 
                });
            } catch (error) {
                console.error(`Error counting service:`, error);
                return 0;
            }
        },

    /**
        * 更新记录
        * @param args 包含主键 (where) 和更新数据 (data)
        * @returns 更新后的记录或null
        */
        Update: async (args: { where: service_uniqueKey; data: service_without_PKs }): Promise<service | null> => {
            try {
                return await prisma.service.update({
                    where: { id: args.where.id },
                    data: args.data 
                });
            } catch (error) {
                console.error(`Error updating service:`, error);
                return null;
            }
        },

    /**
        * 删除记录
        * @param args 主键参数
        * @returns 删除的记录或null
        */
        Delete: async (args: service_uniqueKey): Promise<service | null> => {
            try {
                return await prisma.service.delete({
                    where: { id: args.id },
                });
            } catch (error) {
                console.error(`Error deleting service:`, error);
                return null;
            }
        },  },
  faq: {
    /**
        * 创建faq记录
        * @param data 包含所有字段的数据 (包括手动设置的主键)
        * @returns 创建的记录或null
        */
        Create: async (data: faq): Promise<faq | null> => {
            try {
                return await prisma.faq.create({
                    data: data 
                });
            } catch (error) {
                console.error(`Error creating faq:`, error);
                return null;
            }
        },

    /**
        * 根据主键获取记录
        * @param args 主键参数
        * @returns 记录或null
        */
        Get: async (args: faq_uniqueKey): Promise<faq | null> => {
            try {
                return await prisma.faq.findUnique({
                    where: { id: args.id },
                });
            } catch (error) {
                console.error(`Error getting faq:`, error);
                return null;
            }
        },

    /**
        * 获取所有记录
        * @param args 可选筛选条件 (类型: filtered_faq)
        * @returns 记录数组
        */
        GetAll: async (args?: filtered_faq): Promise<faq[]> => {
            try {
                return await prisma.faq.findMany({
                    where: args as any, 
                });
            } catch (error) {
                console.error(`Error getting all faq:`, error);
                return [];
            }
        },

    /**
        * 分页获取记录
        * @param pageNumber 页码 (默认 1)
        * @param pageSize 每页大小 (默认 10)
        * @param args 可选筛选条件 (类型: filtered_faq)
        * @returns 分页记录数组
        */
        GetPage: async (
            pageNumber: number = 1,
            pageSize: number = 10,
            args?: filtered_faq
        ): Promise<faq[]> => {
            try {
                const skip = (pageNumber - 1) * pageSize;
                return await prisma.faq.findMany({
                    where: args as any, 
                    skip,
                    take: pageSize,
                });
            } catch (error) {
                console.error(`Error getting paged faq:`, error);
                return [];
            }
        },

    /**
        * 统计记录数
        * @param args 可选筛选条件 (类型: filtered_faq)
        * @returns 记录数量
        */
        Count: async (args?: filtered_faq): Promise<number> => {
            try {
                return await prisma.faq.count({
                    where: args as any, 
                });
            } catch (error) {
                console.error(`Error counting faq:`, error);
                return 0;
            }
        },

    /**
        * 更新记录
        * @param args 包含主键 (where) 和更新数据 (data)
        * @returns 更新后的记录或null
        */
        Update: async (args: { where: faq_uniqueKey; data: faq_without_PKs }): Promise<faq | null> => {
            try {
                return await prisma.faq.update({
                    where: { id: args.where.id },
                    data: args.data 
                });
            } catch (error) {
                console.error(`Error updating faq:`, error);
                return null;
            }
        },

    /**
        * 删除记录
        * @param args 主键参数
        * @returns 删除的记录或null
        */
        Delete: async (args: faq_uniqueKey): Promise<faq | null> => {
            try {
                return await prisma.faq.delete({
                    where: { id: args.id },
                });
            } catch (error) {
                console.error(`Error deleting faq:`, error);
                return null;
            }
        },  },
  testimonial: {
    /**
        * 创建testimonial记录
        * @param data 包含所有字段的数据 (包括手动设置的主键)
        * @returns 创建的记录或null
        */
        Create: async (data: testimonial): Promise<testimonial | null> => {
            try {
                return await prisma.testimonial.create({
                    data: data 
                });
            } catch (error) {
                console.error(`Error creating testimonial:`, error);
                return null;
            }
        },

    /**
        * 根据主键获取记录
        * @param args 主键参数
        * @returns 记录或null
        */
        Get: async (args: testimonial_uniqueKey): Promise<testimonial | null> => {
            try {
                return await prisma.testimonial.findUnique({
                    where: { id: args.id },
                });
            } catch (error) {
                console.error(`Error getting testimonial:`, error);
                return null;
            }
        },

    /**
        * 获取所有记录
        * @param args 可选筛选条件 (类型: filtered_testimonial)
        * @returns 记录数组
        */
        GetAll: async (args?: filtered_testimonial): Promise<testimonial[]> => {
            try {
                return await prisma.testimonial.findMany({
                    where: args as any, 
                });
            } catch (error) {
                console.error(`Error getting all testimonial:`, error);
                return [];
            }
        },

    /**
        * 分页获取记录
        * @param pageNumber 页码 (默认 1)
        * @param pageSize 每页大小 (默认 10)
        * @param args 可选筛选条件 (类型: filtered_testimonial)
        * @returns 分页记录数组
        */
        GetPage: async (
            pageNumber: number = 1,
            pageSize: number = 10,
            args?: filtered_testimonial
        ): Promise<testimonial[]> => {
            try {
                const skip = (pageNumber - 1) * pageSize;
                return await prisma.testimonial.findMany({
                    where: args as any, 
                    skip,
                    take: pageSize,
                });
            } catch (error) {
                console.error(`Error getting paged testimonial:`, error);
                return [];
            }
        },

    /**
        * 统计记录数
        * @param args 可选筛选条件 (类型: filtered_testimonial)
        * @returns 记录数量
        */
        Count: async (args?: filtered_testimonial): Promise<number> => {
            try {
                return await prisma.testimonial.count({
                    where: args as any, 
                });
            } catch (error) {
                console.error(`Error counting testimonial:`, error);
                return 0;
            }
        },

    /**
        * 更新记录
        * @param args 包含主键 (where) 和更新数据 (data)
        * @returns 更新后的记录或null
        */
        Update: async (args: { where: testimonial_uniqueKey; data: testimonial_without_PKs }): Promise<testimonial | null> => {
            try {
                return await prisma.testimonial.update({
                    where: { id: args.where.id },
                    data: args.data 
                });
            } catch (error) {
                console.error(`Error updating testimonial:`, error);
                return null;
            }
        },

    /**
        * 删除记录
        * @param args 主键参数
        * @returns 删除的记录或null
        */
        Delete: async (args: testimonial_uniqueKey): Promise<testimonial | null> => {
            try {
                return await prisma.testimonial.delete({
                    where: { id: args.id },
                });
            } catch (error) {
                console.error(`Error deleting testimonial:`, error);
                return null;
            }
        },  },
  article: {
    /**
        * 创建article记录
        * @param data 包含所有字段的数据 (包括手动设置的主键)
        * @returns 创建的记录或null
        */
        Create: async (data: article): Promise<article | null> => {
            try {
                return await prisma.article.create({
                    data: data 
                });
            } catch (error) {
                console.error(`Error creating article:`, error);
                return null;
            }
        },

    /**
        * 根据主键获取记录
        * @param args 主键参数
        * @returns 记录或null
        */
        Get: async (args: article_uniqueKey): Promise<article | null> => {
            try {
                return await prisma.article.findUnique({
                    where: { id: args.id },
                });
            } catch (error) {
                console.error(`Error getting article:`, error);
                return null;
            }
        },

    /**
        * 获取所有记录
        * @param args 可选筛选条件 (类型: filtered_article)
        * @returns 记录数组
        */
        GetAll: async (args?: filtered_article): Promise<article[]> => {
            try {
                return await prisma.article.findMany({
                    where: args as any, 
                });
            } catch (error) {
                console.error(`Error getting all article:`, error);
                return [];
            }
        },

    /**
        * 分页获取记录
        * @param pageNumber 页码 (默认 1)
        * @param pageSize 每页大小 (默认 10)
        * @param args 可选筛选条件 (类型: filtered_article)
        * @returns 分页记录数组
        */
        GetPage: async (
            pageNumber: number = 1,
            pageSize: number = 10,
            args?: filtered_article
        ): Promise<article[]> => {
            try {
                const skip = (pageNumber - 1) * pageSize;
                return await prisma.article.findMany({
                    where: args as any, 
                    skip,
                    take: pageSize,
                });
            } catch (error) {
                console.error(`Error getting paged article:`, error);
                return [];
            }
        },

    /**
        * 统计记录数
        * @param args 可选筛选条件 (类型: filtered_article)
        * @returns 记录数量
        */
        Count: async (args?: filtered_article): Promise<number> => {
            try {
                return await prisma.article.count({
                    where: args as any, 
                });
            } catch (error) {
                console.error(`Error counting article:`, error);
                return 0;
            }
        },

    /**
        * 更新记录
        * @param args 包含主键 (where) 和更新数据 (data)
        * @returns 更新后的记录或null
        */
        Update: async (args: { where: article_uniqueKey; data: article_without_PKs }): Promise<article | null> => {
            try {
                return await prisma.article.update({
                    where: { id: args.where.id },
                    data: args.data 
                });
            } catch (error) {
                console.error(`Error updating article:`, error);
                return null;
            }
        },

    /**
        * 删除记录
        * @param args 主键参数
        * @returns 删除的记录或null
        */
        Delete: async (args: article_uniqueKey): Promise<article | null> => {
            try {
                return await prisma.article.delete({
                    where: { id: args.id },
                });
            } catch (error) {
                console.error(`Error deleting article:`, error);
                return null;
            }
        },  },
  contactinquiry: {
    /**
        * 创建contactinquiry记录
        * @param data 包含所有字段的数据 (包括手动设置的主键)
        * @returns 创建的记录或null
        */
        Create: async (data: contactinquiry): Promise<contactinquiry | null> => {
            try {
                return await prisma.contactinquiry.create({
                    data: data 
                });
            } catch (error) {
                console.error(`Error creating contactinquiry:`, error);
                return null;
            }
        },

    /**
        * 根据主键获取记录
        * @param args 主键参数
        * @returns 记录或null
        */
        Get: async (args: contactinquiry_uniqueKey): Promise<contactinquiry | null> => {
            try {
                return await prisma.contactinquiry.findUnique({
                    where: { id: args.id },
                });
            } catch (error) {
                console.error(`Error getting contactinquiry:`, error);
                return null;
            }
        },

    /**
        * 获取所有记录
        * @param args 可选筛选条件 (类型: filtered_contactinquiry)
        * @returns 记录数组
        */
        GetAll: async (args?: filtered_contactinquiry): Promise<contactinquiry[]> => {
            try {
                return await prisma.contactinquiry.findMany({
                    where: args as any, 
                });
            } catch (error) {
                console.error(`Error getting all contactinquiry:`, error);
                return [];
            }
        },

    /**
        * 分页获取记录
        * @param pageNumber 页码 (默认 1)
        * @param pageSize 每页大小 (默认 10)
        * @param args 可选筛选条件 (类型: filtered_contactinquiry)
        * @returns 分页记录数组
        */
        GetPage: async (
            pageNumber: number = 1,
            pageSize: number = 10,
            args?: filtered_contactinquiry
        ): Promise<contactinquiry[]> => {
            try {
                const skip = (pageNumber - 1) * pageSize;
                return await prisma.contactinquiry.findMany({
                    where: args as any, 
                    skip,
                    take: pageSize,
                });
            } catch (error) {
                console.error(`Error getting paged contactinquiry:`, error);
                return [];
            }
        },

    /**
        * 统计记录数
        * @param args 可选筛选条件 (类型: filtered_contactinquiry)
        * @returns 记录数量
        */
        Count: async (args?: filtered_contactinquiry): Promise<number> => {
            try {
                return await prisma.contactinquiry.count({
                    where: args as any, 
                });
            } catch (error) {
                console.error(`Error counting contactinquiry:`, error);
                return 0;
            }
        },

    /**
        * 更新记录
        * @param args 包含主键 (where) 和更新数据 (data)
        * @returns 更新后的记录或null
        */
        Update: async (args: { where: contactinquiry_uniqueKey; data: contactinquiry_without_PKs }): Promise<contactinquiry | null> => {
            try {
                return await prisma.contactinquiry.update({
                    where: { id: args.where.id },
                    data: args.data 
                });
            } catch (error) {
                console.error(`Error updating contactinquiry:`, error);
                return null;
            }
        },

    /**
        * 删除记录
        * @param args 主键参数
        * @returns 删除的记录或null
        */
        Delete: async (args: contactinquiry_uniqueKey): Promise<contactinquiry | null> => {
            try {
                return await prisma.contactinquiry.delete({
                    where: { id: args.id },
                });
            } catch (error) {
                console.error(`Error deleting contactinquiry:`, error);
                return null;
            }
        },  },
};
