import { initializeApp, getApps } from 'firebase/app';
import { getAuth } from 'firebase/auth';
import { getFirestore } from 'firebase/firestore';

// Placeholder config - in a real scenario, this would be loaded from firebase-applet-config.json
const firebaseConfig = {
  apiKey: "PLACEHOLDER",
  authDomain: "PLACEHOLDER",
  projectId: "PLACEHOLDER",
  storageBucket: "PLACEHOLDER",
  messagingSenderId: "PLACEHOLDER",
  appId: "PLACEHOLDER",
  firestoreDatabaseId: "(default)"
};

let app;
if (!getApps().length) {
  try {
    // Attempt to load real config if it exists
    const realConfig = await import('../../firebase-applet-config.json');
    app = initializeApp(realConfig.default);
  } catch (e) {
    app = initializeApp(firebaseConfig);
  }
} else {
  app = getApps()[0];
}

export const auth = getAuth(app);
export const db = getFirestore(app);
