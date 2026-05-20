require('./config/loadEnv')();

const admin = require('./firebaseAdmin');
const { sendNotification } = require('./services/notificationService');

async function main() {
  const payload = {
    token: process.env.FCM_TOKEN,
    title: process.env.NOTIFICATION_TITLE || 'Test Notification',
    body: process.env.NOTIFICATION_BODY || 'This is a local test notification.',
    pathName: process.env.NOTIFICATION_PATH_NAME,
    projectId: process.env.NOTIFICATION_PROJECT_ID,
    countryId: process.env.NOTIFICATION_COUNTRY_ID,
    paymentId: process.env.NOTIFICATION_PAYMENT_ID,
    includeApns: process.env.INCLUDE_APNS === 'true',
  };

  if (!payload.token) {
    throw new Error('Missing FCM_TOKEN environment variable.');
  }

  const result = await sendNotification(admin, payload);

  console.log('Notification sent successfully.');
  console.log('Firebase response:', result.response);
}

main().catch((error) => {
  console.error('Failed to send notification:', error.message);
  process.exitCode = 1;
});
