"use client"

// Pixel's voice: browser speech synthesis with a female voice when one is available.
// Speech only starts after the visitor has interacted with the page (browsers block it before that),
// and the visitor can switch it off; the choice is remembered on this device.

import { useEffect, useState } from "react"

const KEY = "pixel-voice"
const EVENT = "pixel-voice:change"

// Names of common female system voices across Chrome, Edge, Safari, Android and Windows
const FEMALE = /female|woman|samantha|victoria|karen|moira|tessa|fiona|serena|zira|aria|jenny|sonia|libby|natasha|hazel|susan|emma|ava|allison|google uk english female|google us english/i
const MALE = /\bmale\b|daniel|alex|fred|david|mark|george|ryan|guy|thomas|james|rishi/i

let cachedVoice = null

function pickVoice() {
  if (typeof window === "undefined" || !window.speechSynthesis) return null
  if (cachedVoice) return cachedVoice
  const voices = window.speechSynthesis.getVoices().filter((v) => /^en/i.test(v.lang))
  if (!voices.length) return null
  cachedVoice =
    voices.find((v) => FEMALE.test(v.name) && !MALE.test(v.name)) ||
    voices.find((v) => !MALE.test(v.name)) ||
    voices[0]
  return cachedVoice
}

if (typeof window !== "undefined" && window.speechSynthesis) {
  window.speechSynthesis.addEventListener?.("voiceschanged", () => {
    cachedVoice = null
    pickVoice()
  })
}

export const canSpeak = () => typeof window !== "undefined" && "speechSynthesis" in window

export function isVoiceOn() {
  try {
    return localStorage.getItem(KEY) !== "off"
  } catch {
    return true
  }
}

export function setVoiceOn(on) {
  try {
    localStorage.setItem(KEY, on ? "on" : "off")
  } catch {}
  if (!on) stopSpeaking()
  window.dispatchEvent(new CustomEvent(EVENT, { detail: on }))
}

export function useVoice() {
  const [on, setOn] = useState(true)
  useEffect(() => {
    setOn(isVoiceOn())
    const h = (e) => setOn(e.detail)
    window.addEventListener(EVENT, h)
    return () => window.removeEventListener(EVENT, h)
  }, [])
  return [on, (v) => setVoiceOn(v)]
}

const hasInteracted = () => {
  const ua = typeof navigator !== "undefined" ? navigator.userActivation : null
  return ua ? ua.hasBeenActive : true
}

// Strip emoji and symbols so the voice reads naturally
const clean = (text) =>
  text
    .replace(/[\u{1F300}-\u{1FAFF}\u{2600}-\u{27BF}\u{FE0F}]/gu, "")
    .replace(/[*_#`>]/g, "")
    .replace(/\s+/g, " ")
    .trim()

/**
 * Speak a line. Returns true if speech actually started.
 * onStart / onEnd fire around the spoken audio so the robot can move its mouth.
 */
export function speak(text, { onStart, onEnd } = {}) {
  if (!canSpeak() || !isVoiceOn() || !hasInteracted()) return false
  const line = clean(text)
  if (!line) return false
  const synth = window.speechSynthesis
  synth.cancel()
  const u = new SpeechSynthesisUtterance(line)
  const voice = pickVoice()
  if (voice) u.voice = voice
  u.lang = voice?.lang || "en-US"
  u.pitch = 1.35
  u.rate = 1.04
  u.onstart = () => onStart?.()
  u.onend = () => onEnd?.()
  u.onerror = () => onEnd?.()
  synth.speak(u)
  return true
}

export function stopSpeaking() {
  if (canSpeak()) window.speechSynthesis.cancel()
}
