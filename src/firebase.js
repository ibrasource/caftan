import { initializeApp } from 'firebase/app'
import { getAuth } from 'firebase/auth'
import { getFirestore } from 'firebase/firestore'

const firebaseConfig = {
  apiKey: 'AIzaSyDeVMNkvAYL5eHH0jT0VHcsur1N4RncxsU',
  authDomain: 'caftan-20651.firebaseapp.com',
  projectId: 'caftan-20651',
  storageBucket: 'caftan-20651.firebasestorage.app',
  messagingSenderId: '531742032700',
  appId: '1:531742032700:web:0fc046f157ae41b4c65439',
}

const app = initializeApp(firebaseConfig)

export const auth = getAuth(app)
export const db = getFirestore(app)
export default app
