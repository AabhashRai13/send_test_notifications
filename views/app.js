const form = document.getElementById('notificationForm');
const sendButton = document.getElementById('sendButton');
const clearButton = document.getElementById('clearButton');
const responseOutput = document.getElementById('responseOutput');
const requestStatus = document.getElementById('requestStatus');
const serverStatus = document.getElementById('serverStatus');

function setStatus(element, text, state) {
  element.textContent = text;
  element.className = `status ${state || ''}`.trim();
}

function getValue(id) {
  return document.getElementById(id).value.trim();
}

function buildPayload() {
  const payload = {
    token: getValue('token'),
    title: getValue('title'),
    body: getValue('body'),
  };

  ['pathName', 'projectId', 'countryId', 'paymentId'].forEach((field) => {
    const value = getValue(field);

    if (value) {
      payload[field] = value;
    }
  });

  if (document.getElementById('includeApns').checked) {
    payload.includeApns = true;
  }

  return payload;
}

async function checkServer() {
  try {
    const response = await fetch('/health');

    if (!response.ok) {
      throw new Error(`Server returned ${response.status}`);
    }

    setStatus(serverStatus, 'Server ready', 'ok');
  } catch (error) {
    setStatus(serverStatus, 'Server unavailable', 'error');
  }
}

form.addEventListener('submit', async (event) => {
  event.preventDefault();

  const apiKey = getValue('apiKey');
  const headers = {
    'Content-Type': 'application/json',
  };

  if (apiKey) {
    headers['x-api-key'] = apiKey;
  }

  sendButton.disabled = true;
  setStatus(requestStatus, 'Sending', 'loading');
  responseOutput.textContent = 'Sending notification...';

  try {
    const response = await fetch('/send-notification', {
      method: 'POST',
      headers,
      body: JSON.stringify(buildPayload()),
    });
    const data = await response.json();

    setStatus(requestStatus, response.ok ? 'Sent' : `HTTP ${response.status}`, response.ok ? 'ok' : 'error');
    responseOutput.textContent = JSON.stringify(data, null, 2);
  } catch (error) {
    setStatus(requestStatus, 'Failed', 'error');
    responseOutput.textContent = JSON.stringify({
      success: false,
      message: error.message,
    }, null, 2);
  } finally {
    sendButton.disabled = false;
  }
});

clearButton.addEventListener('click', () => {
  setStatus(requestStatus, 'Idle', '');
  responseOutput.textContent = 'Submit a notification to see the response here.';
});

checkServer();
