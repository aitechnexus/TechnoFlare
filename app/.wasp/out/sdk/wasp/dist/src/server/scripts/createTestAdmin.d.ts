/**
 * Script to create a test admin user directly in the database
 * This bypasses the auth system and creates a user record directly
 *
 * Usage: This can be called from a Wasp action or run via Prisma Studio
 */
import type { PrismaClient } from '@prisma/client';
export declare function createTestAdminUser(prismaClient: PrismaClient): Promise<{
    id: string;
    createdAt: Date;
    email: string | null;
    username: string | null;
    isAdmin: boolean;
    paymentProcessorUserId: string | null;
    lemonSqueezyCustomerPortalUrl: string | null;
    subscriptionStatus: string | null;
    subscriptionPlan: string | null;
    datePaid: Date | null;
    credits: number;
}>;
//# sourceMappingURL=createTestAdmin.d.ts.map