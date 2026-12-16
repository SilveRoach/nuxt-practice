export interface ToastOptions {
  title: string
  description?: string
  color?: 'success' | 'error' | 'info'
}

interface ToastMessage extends ToastOptions {
  id: number
}

export const useToast = () => {
  const currentToast = useState<ToastMessage | null>('app-toast', () => null)

  const add = (options: ToastOptions) => {
    const id = Date.now() + Math.random()
    currentToast.value = { ...options, id }

    if (import.meta.client) {
      window.setTimeout(() => {
        if (currentToast.value?.id === id) {
          currentToast.value = null
        }
      }, 3000)
    }
  }

  const clear = () => {
    currentToast.value = null
  }

  return { currentToast, add, clear }
}
