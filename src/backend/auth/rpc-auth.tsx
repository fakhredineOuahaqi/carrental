'use client'

import { useRouter } from 'next/navigation'
import { useAdminSession } from '@/tools/BackendSession'
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogFooter
} from '@/components/ui/dialog'
import { Button } from '@/components/ui/button'
import { create } from 'zustand'

/**
 * FE Auth Engineer Implementation
 * Style: Luxury Dark Mode (Gold/Zinc)
 * Language: en-US
 */

// Login route from configuration
const LOGIN_ROUTE = '/adminlogin'

// Auth dialog state management
interface AuthDialogState {
  isOpen: boolean
  open: () => void
  close: () => void
}

export const useAuthDialog = create<AuthDialogState>((set) => ({
  isOpen: false,
  open: () => set({ isOpen: true }),
  close: () => set({ isOpen: false })
}))

/**
 * Get the current token from the persist session store
 */
export function getToken(): string | null {
  const session = useAdminSession.getState()
  return session.token || null
}

/**
 * Clear the session state (logout)
 */
export function clearAuth(): void {
  useAdminSession.getState().reset()
}

/**
 * Handle 401 Unauthorized errors
 * Logic: Clear local cache and trigger the global dialog
 * Note: Does not pop up if the user is already on the login page
 */
export function handleUnauthorized(): void {
  clearAuth()
  
  // Skip if already on the login page to prevent duplicate prompts
  if (typeof window !== 'undefined' && window.location.pathname.includes(LOGIN_ROUTE)) {
    return
  }
  
  useAuthDialog.getState().open()
}

/**
 * AuthExpiredDialog Component
 * Positioned fixed at the bottom-right as per layout requirements.
 * Styled with luxury theme colors (Gold/Dark Zinc).
 */
export function AuthExpiredDialog() {
  const router = useRouter()
  const { isOpen, close } = useAuthDialog()

  const handleLogin = () => {
    close()
    router.push(LOGIN_ROUTE)
  }

  return (
    <Dialog open={isOpen} onOpenChange={close}>
      <DialogContent 
        className="fixed bottom-4 right-4 left-auto top-auto translate-x-0 translate-y-0 w-[calc(100%-2rem)] max-w-[380px] border-border bg-popover/95 backdrop-blur-sm shadow-md rounded-lg sm:rounded-lg"
      >
        <DialogHeader className="space-y-2">
          <DialogTitle className="font-header text-xl font-semibold text-foreground tracking-tight">
            Initialize Login Account
          </DialogTitle>
          <DialogDescription className="font-body text-sm text-muted-foreground leading-relaxed">
            Please log in with a test account to experience all available features and dashboard functionalities.
          </DialogDescription>
        </DialogHeader>
        <DialogFooter className="mt-4 flex flex-row justify-end gap-3">
          <Button 
            variant="outline" 
            onClick={close}
            className="font-body border-border hover:bg-accent hover:text-accent-foreground transition-colors cursor-pointer"
          >
            Later
          </Button>
          <Button 
            onClick={handleLogin}
            className="font-body bg-primary text-primary-foreground hover:opacity-90 active:scale-[0.98] transition-all cursor-pointer font-medium px-6"
          >
            Go to Login
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  )
}