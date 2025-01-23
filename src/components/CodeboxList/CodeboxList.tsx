import { useReducer } from 'react'
import './CodeboxList.css'
import { CodeboxActionKind, codeboxesReducer } from './reducer'
import { CodeboxState } from '../Codebox/types'
import { Codebox } from '../Codebox/Codebox'

export const CodeboxList = () => {

  const [codeboxes, dispatch] = useReducer(codeboxesReducer, [])

  const handleAddCodebox = () => {
    dispatch({
      type: CodeboxActionKind.ADDED
    })
  }

  const handleDeleteCodebox = (codebox: CodeboxState) => {
    dispatch({
      type: CodeboxActionKind.DELETED,
      id: codebox.id
    })
  }

  const handleChangeCodebox = () => {
    dispatch({
      type: CodeboxActionKind.CHANGED
    })
  }

  return (
    <div className='codeboxlist'>
      {
        codeboxes.map((codeboxState: CodeboxState) => {
          return <Codebox 
            state={codeboxState}
            onChange={handleChangeCodebox}
            onDelete={handleDeleteCodebox}
          />
        })
      }
      <div className='controls'>
        <button onClick={handleAddCodebox}>Add Cell</button>
      </div>
    </div>
  )
}
