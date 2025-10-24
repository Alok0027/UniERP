'use client'

import { useState, useCallback } from 'react'

export interface Toast {
  id: string
  title?: string
  description?: string
  action?: React.ReactNode
  variant?: 'default' | 'destructive'
}

interface ToastState {
  toasts: Toast[]
}

interface ToastActions {
  toast: (props: Omit<Toast, 'id'>) => void
  dismiss: (toastId?: string) => void
}

const toastState: ToastState = {
  toasts: []
}

const listeners: Array<(state: ToastState) => void> = []

let memoryState = toastState

function dispatch(action: any) {
  memoryState = reducer(memoryState, action)
  listeners.forEach((listener) => {
    listener(memoryState)
  })
}

function reducer(state: ToastState, action: any): ToastState {
  switch (action.type) {
    case 'ADD_TOAST':
      return {
        ...state,
        toasts: [action.toast, ...state.toasts]
      }
    case 'UPDATE_TOAST':
      return {
        ...state,
        toasts: state.toasts.map((t) =>
          t.id === action.toast.id ? { ...t, ...action.toast } : t
        )
      }
    case 'DISMISS_TOAST': {
      const { toastId } = action

      if (toastId) {
        return {
          ...state,
          toasts: state.toasts.filter((t) => t.id !== toastId)
        }
      } else {
        return {
          ...state,
          toasts: []
        }
      }
    }
    case 'REMOVE_TOAST':
      return {
        ...state,
        toasts: state.toasts.filter((t) => t.id !== action.toastId)
      }
  }

  return state
}

function genId() {
  return Math.random().toString(36).substr(2, 9)
}

export function useToast(): ToastState & ToastActions {
  const [state, setState] = useState<ToastState>(memoryState)

  useState(() => {
    listeners.push(setState)
    return () => {
      const index = listeners.indexOf(setState)
      if (index > -1) {
        listeners.splice(index, 1)
      }
    }
  })

  const toast = useCallback(({ ...props }: Omit<Toast, 'id'>) => {
    const id = genId()

    const update = (props: Partial<Toast>) =>
      dispatch({
        type: 'UPDATE_TOAST',
        toast: { ...props, id }
      })

    const dismiss = () => dispatch({ type: 'DISMISS_TOAST', toastId: id })

    dispatch({
      type: 'ADD_TOAST',
      toast: {
        ...props,
        id,
        update,
        dismiss
      } as Toast
    })

    return {
      id,
      dismiss,
      update
    }
  }, [])

  const dismiss = useCallback((toastId?: string) => {
    dispatch({ type: 'DISMISS_TOAST', toastId })
  }, [])

  return {
    ...state,
    toast,
    dismiss
  }
}
