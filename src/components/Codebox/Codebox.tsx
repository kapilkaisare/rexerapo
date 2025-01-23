import './Codebox.css'
import { CodeboxState } from './types'

type CodeboxProps = {
  state: CodeboxState;
  onChange: () => void;
  onDelete: () => void;
}


export const Codebox = (props: CodeboxProps) => {
  return (
    <div className="codebox">
      <div className="toolbar">
        <button onClick={() => {}}>Run Code</button>
        <button onClick={props.onDelete}>x</button>
      </div>
      <div className="content">
        <textarea className="content-text">{props.state.text}</textarea>
      </div>
      <div className="footer"></div>
    </div>
  )
}
