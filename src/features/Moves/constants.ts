import type { Action } from './types'

export const ACTIONS: Record<string, Action> = {
  'one': {
    id: 'one',
    moves: [1,1,1]
  },
  'two': {
    id: 'two',
    moves: [1,1,1]
  },
  'three': {
    id: 'three',
    moves: [1,1,1]
  }
} as const
