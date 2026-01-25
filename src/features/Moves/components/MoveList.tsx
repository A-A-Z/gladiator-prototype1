import { MoveBox } from './MoveBox'
import '../assets/move-list.css'

import type { FC } from 'react'
import type { MoveBlock } from '../types'

export const MoveList: FC = () => {
  const moves: MoveBlock[] = [
    { id: 1, moveId: null },
    { id: 2, moveId: null },
    { id: 3, moveId: null },
    { id: 4, moveId: null },
    { id: 5, moveId: null }
  ]
  return (
    <ul className="move-list">
      {moves.map(block => (
        <li key={block.id} className="move-list__item">
          <MoveBox {...block} isHighlighted />
        </li>
      ))}
    </ul>
  )
}
