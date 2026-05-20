const admin = require('../firebaseAdmin');
const { sendNotification } = require('../services/notificationService');

const REQUIRED_FIELDS = ['token', 'title', 'body'];

function validateNotificationRequest(body) {
  const missingFields = REQUIRED_FIELDS.filter((field) => !body[field]);

  if (missingFields.length > 0) {
    return `Missing required field${missingFields.length > 1 ? 's' : ''}: ${missingFields.join(', ')}.`;
  }

  return null;
}

async function sendTestNotification(req, res) {
  const validationError = validateNotificationRequest(req.body);

  if (validationError) {
    return res.status(400).json({
      success: false,
      message: validationError,
    });
  }

  try {
    console.log('Sending test notification:', {
      hasToken: Boolean(req.body.token),
      title: req.body.title,
      pathName: req.body.pathName,
      projectId: req.body.projectId,
    });

    const result = await sendNotification(admin, req.body);

    return res.status(200).json({
      success: true,
      message: 'Notification sent successfully.',
      response: result.response,
      firebaseMessage: result.message,
    });
  } catch (error) {
    const showStack = process.env.NODE_ENV === 'development';
    const statusCode = error.code === 'FIREBASE_SEND_TIMEOUT' ? 504 : 500;

    console.error('Notification send failed:', {
      code: error.code || 'UNKNOWN',
      message: error.message || 'Unknown error occurred.',
    });

    return res.status(statusCode).json({
      success: false,
      message: 'Error sending notification.',
      error: {
        code: error.code || 'UNKNOWN',
        message: error.message || 'Unknown error occurred.',
        stack: showStack ? error.stack : undefined,
      },
    });
  }
}

module.exports = {
  sendTestNotification,
  validateNotificationRequest,
};
