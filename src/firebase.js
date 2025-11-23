import { initializeApp } from 'firebase/app'
import { getAuth } from 'firebase/auth'
import { getFirestore } from 'firebase/firestore'
import { getStorage } from 'firebase/storage'
import { getAnalytics } from 'firebase/analytics'

const firebaseConfig = {
  apiKey: import.meta.env.VITE_FIREBASE_API_KEY,
  authDomain: import.meta.env.VITE_FIREBASE_AUTH_DOMAIN,
  projectId: import.meta.env.VITE_FIREBASE_PROJECT_ID,
  storageBucket: import.meta.env.VITE_FIREBASE_STORAGE_BUCKET,
  messagingSenderId: import.meta.env.VITE_FIREBASE_MESSAGING_SENDER_ID,
  appId: import.meta.env.VITE_FIREBASE_APP_ID,
  measurementId: import.meta.env.VITE_FIREBASE_MEASUREMENT_ID,
}

let app
let auth
let db
let storage
let analytics
try {
  app = initializeApp(firebaseConfig)
  auth = getAuth(app)
  db = getFirestore(app)
  storage = getStorage(app)
  const enableAnalytics = import.meta.env.VITE_ENABLE_ANALYTICS === 'true'
  const isLocal = typeof window !== 'undefined' && window.location?.hostname === 'localhost'
  if (typeof window !== 'undefined' && firebaseConfig.measurementId && enableAnalytics && !isLocal) {
    analytics = getAnalytics(app)
  }
} catch (e) {
  console.warn('Firebase config eksik veya hatalı. .env değişkenlerini tanımlayın.')
}

export { auth, db, storage, analytics }