/**
 * Creates a test admin user in the database
 * Note: Password must be set via Wasp's auth system (signup or password reset)
 */
export async function createAdminUser(prismaClient) {
    const testEmail = 'admin@technoflare.test';
    const testUsername = 'admin';
    try {
        // Check if user exists
        let user = await prismaClient.user.findUnique({
            where: { email: testEmail },
        });
        if (user) {
            // Update to admin if not already
            if (!user.isAdmin) {
                user = await prismaClient.user.update({
                    where: { email: testEmail },
                    data: {
                        isAdmin: true,
                        credits: 100,
                        subscriptionStatus: 'active',
                        subscriptionPlan: 'pro',
                    },
                });
                console.log(`✅ Updated user to admin: ${testEmail}`);
            }
        }
        else {
            // Create new admin user
            user = await prismaClient.user.create({
                data: {
                    email: testEmail,
                    username: testUsername,
                    isAdmin: true,
                    credits: 100,
                    subscriptionStatus: 'active',
                    subscriptionPlan: 'pro',
                    datePaid: new Date(),
                },
            });
            console.log(`✅ Created admin user: ${testEmail}`);
        }
        return {
            success: true,
            email: testEmail,
            message: `Admin user ready: ${testEmail}. Use "Forgot Password" to set your password.`,
        };
    }
    catch (error) {
        console.error('Error creating admin user:', error);
        return {
            success: false,
            error: error instanceof Error ? error.message : 'Unknown error',
        };
    }
}
//# sourceMappingURL=createAdminUser.js.map