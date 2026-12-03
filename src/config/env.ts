import dotenv from 'dotenv';

dotenv.config();

export const env = {
  baseUrl: process.env.BASE_URL ?? 'https://opensource-demo.orangehrmlive.com',
  adminUsername: process.env.ADMIN_USERNAME ?? 'Admin',
  // Public credentials published on the OrangeHRM demo login page, not a real secret.
  adminPassword: process.env.ADMIN_PASSWORD ?? 'admin123',
};
