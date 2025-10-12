import admin from 'firebase-admin'
import dotenv from 'dotenv'

dotenv.config()

let firebaseApp = null

// Check if Firebase credentials are properly configured
const hasValidCredentials = () => {
  return process.env.FIREBASE_PROJECT_ID &&
    process.env.FIREBASE_PRIVATE_KEY &&
    process.env.FIREBASE_CLIENT_EMAIL &&
    process.env.FIREBASE_PRIVATE_KEY !== 'your_private_key_here'
}

// Initialize Firebase only if credentials are valid
if (hasValidCredentials()) {
  try {
    const serviceAccount = {
      type: "service_account",
      project_id: process.env.FIREBASE_PROJECT_ID,
      private_key_id: process.env.FIREBASE_PRIVATE_KEY_ID,
      private_key: process.env.FIREBASE_PRIVATE_KEY?.replace(/\\n/g, '\n'),
      client_email: process.env.FIREBASE_CLIENT_EMAIL,
      client_id: process.env.FIREBASE_CLIENT_ID,
      auth_uri: process.env.FIREBASE_AUTH_URI,
      token_uri: process.env.FIREBASE_TOKEN_URI,
    }

    if (!admin.apps.length) {
      firebaseApp = admin.initializeApp({
        credential: admin.credential.cert(serviceAccount),
      })
      console.log('✅ Firebase Admin initialized successfully')
    }
  } catch (error) {
    console.warn('⚠️  Firebase Admin initialization failed:', error.message)
    console.warn('⚠️  Firebase features will be disabled. Please configure Firebase credentials in .env file')
  }
} else {
  console.warn('⚠️  Firebase credentials not configured. Firebase features will be disabled.')
  console.warn('⚠️  Please update your .env file with valid Firebase credentials.')
}

export default admin
