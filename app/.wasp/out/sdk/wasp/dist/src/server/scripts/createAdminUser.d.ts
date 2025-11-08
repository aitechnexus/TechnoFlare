import type { PrismaClient } from '@prisma/client';
/**
 * Creates a test admin user in the database
 * Note: Password must be set via Wasp's auth system (signup or password reset)
 */
export declare function createAdminUser(prismaClient: PrismaClient): Promise<{
    success: boolean;
    email: string;
    message: string;
    error?: undefined;
} | {
    success: boolean;
    error: string;
    email?: undefined;
    message?: undefined;
}>;
//# sourceMappingURL=createAdminUser.d.ts.map