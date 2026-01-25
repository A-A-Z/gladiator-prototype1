import '../assets/move-box.css'

import type { FC } from 'react'
import type { MoveBoxProps } from '../types'

export const MoveBox: FC<MoveBoxProps> = ({ moveId }) => {
  return (
    <div className="move-box">Move {moveId ?? 'x'}</div>
  )
}
