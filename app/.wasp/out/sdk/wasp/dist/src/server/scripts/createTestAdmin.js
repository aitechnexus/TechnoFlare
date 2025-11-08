/**
 * Script to create a test admin user directly in the database
 * This bypasses the auth system and creates a user record directly
 *
 * Usage: This can be called from a Wasp action or run via Prisma Studio
 */
export async function createTestAdminUser(prismaClient) {
    const testAdminEmail = 'admin@technoflare.test';
    const testAdminUsername = 'admin';
    // Check if user already exists
    const existingUser = await prismaClient.user.findUnique({
        where: { email: testAdminEmail },
    });
    if (existingUser) {
        // Update to admin if not already
        if (!existingUser.isAdmin) {
            await prismaClient.user.update({
                where: { email: testAdminEmail },
                data: {
                    isAdmin: true,
                    credits: 100, // Give admin plenty of credits for testing
                },
            });
            console.log(`✅ Updated user to admin: ${testAdminEmail}`);
        }
        else {
            console.log(`ℹ️  Admin user already exists: ${testAdminEmail}`);
        }
        return existingUser;
    }
    // Create new admin user
    // Note: Password will need to be set through Wasp's auth system
    // The user will need to use "Forgot Password" to set their password initially
    const adminUser = await prismaClient.user.create({
        data: {
            email: testAdminEmail,
            username: testAdminUsername,
            isAdmin: true,
            credits: 100,
            subscriptionStatus: 'active',
            subscriptionPlan: 'pro',
            datePaid: new Date(),
        },
    });
    console.log(`✅ Created test admin user: ${testAdminEmail}`);
    console.log(`📝 Note: You'll need to use "Forgot Password" to set the password for this account`);
    console.log(`   Or add ${testAdminEmail} to ADMIN_EMAILS in .env.server and sign up normally`);
    return adminUser;
}
//# sourceMappingURL=createTestAdmin.js.map