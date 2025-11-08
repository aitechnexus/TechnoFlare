import { type GetVerificationEmailContentFn, type GetPasswordResetEmailContentFn } from 'wasp/server/auth';

export const getVerificationEmailContent: GetVerificationEmailContentFn = ({ verificationLink }) => ({
  subject: 'Verify your TechnoFlare account',
  text: `Welcome to TechnoFlare! Click the link below to verify your email: ${verificationLink}`,
  html: `
        <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
          <h2 style="color: #2563eb;">Welcome to TechnoFlare!</h2>
          <p>Thank you for signing up. Please verify your email address to get started with your India tax compliance journey.</p>
          <p><a href="${verificationLink}" style="background-color: #2563eb; color: white; padding: 10px 20px; text-decoration: none; border-radius: 5px; display: inline-block;">Verify Email</a></p>
          <p>If the button doesn't work, copy and paste this link into your browser:</p>
          <p style="color: #666; font-size: 12px;">${verificationLink}</p>
        </div>
    `,
});

export const getPasswordResetEmailContent: GetPasswordResetEmailContentFn = ({ passwordResetLink }) => ({
  subject: 'Reset your TechnoFlare password',
  text: `Click the link below to reset your password: ${passwordResetLink}`,
  html: `
        <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
          <h2 style="color: #2563eb;">Reset Your Password</h2>
          <p>You requested a password reset for your TechnoFlare account. Click the button below to reset your password.</p>
          <p><a href="${passwordResetLink}" style="background-color: #2563eb; color: white; padding: 10px 20px; text-decoration: none; border-radius: 5px; display: inline-block;">Reset Password</a></p>
          <p>If you didn't request this, please ignore this email.</p>
          <p>If the button doesn't work, copy and paste this link into your browser:</p>
          <p style="color: #666; font-size: 12px;">${passwordResetLink}</p>
        </div>
    `,
});
