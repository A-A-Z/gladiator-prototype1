export interface MoveBlock {
  id: number
  moveId: number | null
}

export interface MoveBoxProps extends MoveBlock {
  isHighlighted: boolean
}
