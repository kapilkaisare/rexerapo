import { CodeboxState } from "../Codebox/types"
import { v4 as uuidv4 } from 'uuid'

export enum CodeboxActionKind {
  ADDED = 'added',
  CHANGED = 'changed',
  DELETED = 'deleted',
}

export interface CodeboxAction {
  type: CodeboxActionKind;
  codebox?: CodeboxState;
}

export const codeboxesReducer = (
  codeboxes: CodeboxState[],
  action: CodeboxAction
) => {
  switch (action.type) {
    case CodeboxActionKind.ADDED: {
      return [
        ...codeboxes,
        {
          id: uuidv4(),
          text: ''
        }
      ]
    }
    case CodeboxActionKind.CHANGED: {
      return codeboxes.map((codebox: CodeboxState) => {
        if (codebox.id === action.codebox?.id) {
          return action.codebox;
        } else {
          return codebox;
        }
      });
    }
    case CodeboxActionKind.DELETED: {
      return codeboxes.filter((codebox) => codebox.id !== action.codebox?.id);
    }
    default: {
      throw Error(`Codeboxes Reducer: Unknown action - ${action.type}`)
    }
  }
}