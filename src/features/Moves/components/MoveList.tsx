import { MoveBox } from './MoveBox'
import '../assets/move-list.css'

import type { FC } from 'react'

// TODO: move
interface MoveBlock {
  id: number
}

export const MoveList: FC = () => {
  const moves: MoveBlock[] = [
    { id: 1 },
    { id: 2 },
    { id: 3 }
  ]
  return (
    <ul className="move-list">
      {moves.map(({ id }) => (
        <li key={id}><MoveBox /></li>
      ))}
    </ul>
  )
}
