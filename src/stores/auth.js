import { defineStore } from 'pinia'
import {
  createUserWithEmailAndPassword,
  onAuthStateChanged,
  signInWithEmailAndPassword,
  signOut,
} from 'firebase/auth'
import { doc, serverTimestamp, setDoc } from 'firebase/firestore'
import { auth, db } from '../firebase'

export const useAuthStore = defineStore('auth', {
  state: () => ({
    user: null,
    loading: true,
  }),
  getters: {
    isAuthenticated: (state) => Boolean(state.user),
  },
  actions: {
    init() {
      if (this._unsubAuth) return
      this._unsubAuth = onAuthStateChanged(auth, (user) => {
        this.user = user
        this.loading = false
      })
    },
    async register(email, password) {
      const credentials = await createUserWithEmailAndPassword(auth, email, password)
      await setDoc(doc(db, 'users', credentials.user.uid), {
        email: credentials.user.email,
        createdAt: serverTimestamp(),
      })
      return credentials.user
    },
    async login(email, password) {
      const credentials = await signInWithEmailAndPassword(auth, email, password)
      return credentials.user
    },
    async logout() {
      await signOut(auth)
    },
  },
})
