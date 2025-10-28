
import 'dotenv/config';
import { initializeApp, cert, getApps, App } from 'firebase-admin/app';
import { getAuth, Auth } from 'firebase-admin/auth';
import { getFirestore, Firestore } from 'firebase-admin/firestore';

let adminApp: App | undefined;
let adminAuth: Auth | undefined;
let adminDb: Firestore | undefined;

const serviceAccountKey = process.env.FIREBASE_SERVICE_ACCOUNT_KEY;

if (serviceAccountKey) {
  try {
    const serviceAccount = JSON.parse(serviceAccountKey);
    if (!getApps().some((app) => app?.name === 'admin')) {
      adminApp = initializeApp(
        {
          credential: cert(serviceAccount),
        },
        'admin'
      );
    } else {
      adminApp = getApps().find((app) => app?.name === 'admin');
    }

    if (adminApp) {
      adminAuth = getAuth(adminApp);
      adminDb = getFirestore(adminApp);
    }
  } catch (error) {
    console.error('Error parsing FIREBASE_SERVICE_ACCOUNT_KEY:', error);
    console.warn(
      'Firebase Admin SDK initialization failed due to a malformed service account key.'
    );
  }
} else {
  console.warn(`
    ********************************************************************************
    *** WARNING: FIREBASE_SERVICE_ACCOUNT_KEY environment variable is not set. ***
    *** Admin functionality (like CSV upload) will not work.                     ***
    ********************************************************************************
    To fix this:
    1. Go to your Firebase Project Settings > Service accounts.
    2. Click "Generate new private key".
    3. Copy the contents of the downloaded JSON file.
    4. Set it as the value for the 'FIREBASE_SERVICE_ACCOUNT_KEY' environment variable.
    ********************************************************************************
  `);
}

export { adminAuth, adminDb };
