require('@testing-library/jest-dom')

// Mock driver.js — the tour library manipulates DOM outside React
jest.mock('driver.js', () => ({
  driver: jest.fn(() => ({
    drive: jest.fn(),
    destroy: jest.fn(),
  })),
}))

// Mock driver.js CSS import
jest.mock('driver.js/dist/driver.css', () => ({}))

// Stub localStorage
const localStorageMock = (() => {
  let store = {}
  return {
    getItem: jest.fn((key) => store[key] || null),
    setItem: jest.fn((key, value) => { store[key] = value }),
    removeItem: jest.fn((key) => { delete store[key] }),
    clear: jest.fn(() => { store = {} }),
  }
})()
Object.defineProperty(window, 'localStorage', { value: localStorageMock })

// Stub AudioContext for Web Audio API sounds
class MockOscillator {
  connect() { return this }
  start() {}
  stop() {}
  frequency = { setValueAtTime: jest.fn() }
  type = 'sine'
}
class MockGainNode {
  connect() { return this }
  gain = { setValueAtTime: jest.fn(), exponentialRampToValueAtTime: jest.fn() }
}
class MockAudioContext {
  currentTime = 0
  createOscillator() { return new MockOscillator() }
  createGain() { return new MockGainNode() }
  destination = {}
}
window.AudioContext = MockAudioContext
window.webkitAudioContext = MockAudioContext
