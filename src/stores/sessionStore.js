import { defineStore } from 'pinia'
import { ref } from 'vue'

export const useSessionStore = defineStore('session', () => {
  const sessions = ref(readSessions())

  function readSessions() {
    try { return JSON.parse(sessionStorage.getItem('moz-sessions-v1') || '{}') } catch { return {} }
  }
  function save() {
    try { sessionStorage.setItem('moz-sessions-v1', JSON.stringify(sessions.value)) } catch { /* Session remains in memory. */ }
  }
  function signIn(module, email) {
    if (!['edu', 'business'].includes(module) || !email?.trim()) return false
    sessions.value = { ...sessions.value, [module]: { email: email.trim(), joinedAt: Date.now() } }
    save()
    return true
  }
  function signOut(module) {
    const next = { ...sessions.value }
    delete next[module]
    sessions.value = next
    save()
  }
  function isSignedIn(module) { return Boolean(sessions.value[module]?.email) }
  return { sessions, signIn, signOut, isSignedIn }
})
