import { useCallback } from 'react'
import { useNavigate } from 'react-router-dom'

type TransitionDirection = 'forward' | 'backward'

/**
 * Wraps react-router-dom's useNavigate with the View Transitions API.
 * Falls back to instant navigation in unsupported browsers.
 */
export function useViewTransitionNavigate() {
  const navigate = useNavigate()

  const transitionNavigate = useCallback(
    (to: string, direction: TransitionDirection = 'forward') => {
      if (!document.startViewTransition) {
        navigate(to)
        return
      }

      document.startViewTransition({
        update: () => {
          navigate(to)
          // flushSync is not needed here — React 18 batches inside startViewTransition callbacks
        },
        types: [direction],
      } as any)
    },
    [navigate]
  )

  const goBack = useCallback(
    () => {
      if (!document.startViewTransition) {
        navigate(-1)
        return
      }

      document.startViewTransition({
        update: () => {
          navigate(-1)
        },
        types: ['backward'],
      } as any)
    },
    [navigate]
  )

  return { transitionNavigate, goBack }
}
