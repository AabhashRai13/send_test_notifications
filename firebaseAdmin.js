const fs = require('fs');
const path = require('path');
const admin = require('firebase-admin');

const localCredentialFiles = {
  production: 'service-account.production.local.json',
  staging: 'service-account.staging.local.json',
  development: 'service-account.development.local.json',
};

function getLocalCredentialPath() {
  const firebaseEnv = process.env.FIREBASE_ENV || process.env.NODE_ENV || 'development';
  const credentialFile = localCredentialFiles[firebaseEnv] || localCredentialFiles.development;

  return path.resolve(process.cwd(), credentialFile);
}

function loadCredential() {
  const credentialPath = process.env.FIREBASE_SERVICE_ACCOUNT_PATH
    ? path.resolve(process.cwd(), process.env.FIREBASE_SERVICE_ACCOUNT_PATH)
    : getLocalCredentialPath();

  if (!fs.existsSync(credentialPath) && !process.env.FIREBASE_SERVICE_ACCOUNT_PATH) {
    console.log('Initializing Firebase Admin with application default credentials.');
    return admin.credential.applicationDefault();
  }

  if (!fs.existsSync(credentialPath)) {
    throw new Error(`Firebase credentials file not found: ${credentialPath}`);
  }

  const credentials = JSON.parse(fs.readFileSync(credentialPath, 'utf8'));

  console.log(`Initializing Firebase Admin with credentials from ${credentialPath}`);
  return admin.credential.cert(credentials);
}

if (admin.apps.length === 0) {
  admin.initializeApp({
    credential: loadCredential(),
  });
}

module.exports = admin;
