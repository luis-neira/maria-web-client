import {
  configureStore,
  createSlice,
  type PayloadAction
} from '@reduxjs/toolkit'
import type { ExaminationSession, MarkedReflection, Session } from './session'

const slice = createSlice({
  name: 'examinationSession',
  initialState: { session: undefined as Session | undefined },
  reducers: {
    selectionConfirmed(state, action: PayloadAction<string>) {
      if (state.session?.confirmedStateOfLifeKey !== action.payload) {
        state.session = {
          confirmedStateOfLifeKey: action.payload,
          marks: [],
          visitedExaminations: [],
          visitedSections: []
        }
      }
    },
    cleared(state) {
      state.session = undefined
    },
    markToggled(state, action: PayloadAction<MarkedReflection>) {
      if (!state.session) {
        return
      }

      const index = state.session.marks.findIndex(
        mark => mark.key === action.payload.key
      )

      if (index === -1) {
        state.session.marks.push(action.payload)
      } else {
        state.session.marks.splice(index, 1)
      }
    },
    examinationVisited(state, action: PayloadAction<string>) {
      if (
        state.session &&
        !state.session.visitedExaminations.includes(action.payload)
      ) {
        state.session.visitedExaminations.push(action.payload)
      }
    },
    sectionVisited(state, action: PayloadAction<string>) {
      if (
        state.session &&
        !state.session.visitedSections.includes(action.payload)
      ) {
        state.session.visitedSections.push(action.payload)
      }
    }
  }
})

export function createExaminationSession(): ExaminationSession {
  const store = configureStore({ reducer: slice.reducer })

  return {
    getSnapshot: () => store.getState().session,
    subscribe: store.subscribe,
    confirmSelection: key => {
      store.dispatch(slice.actions.selectionConfirmed(key))
    },
    clear: () => {
      store.dispatch(slice.actions.cleared())
    },
    toggleMark: reflection => {
      store.dispatch(slice.actions.markToggled(reflection))
    },
    visitExamination: key => {
      store.dispatch(slice.actions.examinationVisited(key))
    },
    visitSection: key => {
      store.dispatch(slice.actions.sectionVisited(key))
    }
  }
}
