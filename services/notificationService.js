function buildMessage(payload) {
  const data = {};

  ['pathName', 'projectId', 'countryId', 'paymentId'].forEach((field) => {
    if (payload[field]) {
      data[field] = String(payload[field]);
    }
  });

  const message = {
    notification: {
      title: payload.title,
      body: payload.body,
    },
    token: payload.token,
  };

  if (Object.keys(data).length > 0) {
    message.data = data;
  }

  if (payload.includeApns) {
    message.apns = {
      payload: {
        aps: {
          contentAvailable: true,
          badge: 1,
        },
      },
    };
  }

  return message;
}

async function sendNotification(admin, payload) {
  const message = buildMessage(payload);
  const timeoutMs = Number(process.env.FIREBASE_SEND_TIMEOUT_MS || 15000);
  const response = await withTimeout(
    admin.messaging().send(message),
    timeoutMs,
    'Firebase send timed out. Check your internet connection, Firebase credentials, and device token.'
  );

  return { response, message };
}

function withTimeout(promise, timeoutMs, message) {
  let timeoutId;

  const timeout = new Promise((_, reject) => {
    timeoutId = setTimeout(() => {
      const error = new Error(message);
      error.code = 'FIREBASE_SEND_TIMEOUT';
      reject(error);
    }, timeoutMs);
  });

  return Promise.race([promise, timeout]).finally(() => clearTimeout(timeoutId));
}

module.exports = {
  buildMessage,
  sendNotification,
};
