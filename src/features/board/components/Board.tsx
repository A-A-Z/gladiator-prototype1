import { MoveList } from 'features/moves'
import type { FC } from 'react'

export const Board: FC = () => {
  return (
    <div className="board">
      <div className="board__moves">
        <MoveList />
        <MoveList />
      </div>
    </div>
  )
}
