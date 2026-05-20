# Send Test Notifications

Local-only Express tool for sending Firebase Cloud Messaging test notifications while debugging notification flows.

This project is intentionally small. It is meant to run on your own machine, not as a public hosted API.

## Setup

1. Install dependencies:

   ```sh
   npm install
   ```

2. Copy the example environment file:

   ```sh
   cp .env.example .env
   ```

3. Download a Firebase Admin SDK credentials JSON file from Firebase Console.

4. Save it locally using one of these ignored filenames, or set `FIREBASE_SERVICE_ACCOUNT_PATH` to another local JSON path:

   - `service-account.development.local.json` for development
   - `service-account.staging.local.json` for staging
   - `service-account.production.local.json` for production

5. Start the server:

   ```sh
   FIREBASE_SERVICE_ACCOUNT_PATH=./service-account.development.local.json npm start
   ```

The server binds to `127.0.0.1` by default so it is reachable only from your local machine.

Open the browser UI at:

```text
http://127.0.0.1:3000
```

## Environment

```sh
PORT=3000
HOST=127.0.0.1
NODE_ENV=development
FIREBASE_SERVICE_ACCOUNT_PATH=./service-account.development.local.json
FIREBASE_SEND_TIMEOUT_MS=15000
LOCAL_API_KEY=change-me
```

`LOCAL_API_KEY` is optional. When it is set, requests must include an `x-api-key` header with the same value.

## Send a Notification

```sh
curl -X POST http://127.0.0.1:3000/send-notification \
  -H "Content-Type: application/json" \
  -H "x-api-key: change-me" \
  -d '{
    "token": "DEVICE_FCM_TOKEN",
    "title": "Test Notification",
    "body": "This is a local test notification.",
    "pathName": "exampleRoute",
    "projectId": "13"
  }'
```

Optional fields: `pathName`, `projectId`, `countryId`, `paymentId`, and `includeApns`.

## CLI Example

```sh
FIREBASE_SERVICE_ACCOUNT_PATH=./service-account.development.local.json \
FCM_TOKEN=DEVICE_FCM_TOKEN \
NOTIFICATION_TITLE="Test Notification" \
NOTIFICATION_BODY="Sent from the local CLI" \
node sendNotification.js
```

## Debug Endpoints

These endpoints are useful when your client app posts debug information after a notification is opened:

- `POST /api/print-params`
- `POST /api/print-from-where-params`

They are protected by `LOCAL_API_KEY` when that environment variable is set.

## Safety

Never commit Firebase Admin SDK credentials, `.env` files, or real device tokens. If credentials were ever committed or shared, rotate those Firebase service account keys in Google Cloud before publishing the repository.

## Checks

```sh
npm run check
```
