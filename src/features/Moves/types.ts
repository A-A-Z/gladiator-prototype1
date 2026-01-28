import { ACTIONS } from './constants'

export interface MoveBlock {
  id: number
  moveId: number | null
}

export interface MoveBoxProps extends MoveBlock {
  isHighlighted: boolean
}

export interface Action {
  id: string,
  moves: number[]
}

export type ActionId = keyof typeof ACTIONS // TODO: not working
// const foo: ActionId = ''