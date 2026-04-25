'use client'

import { useRouter } from 'next/navigation'
import { useUserSession } from '@/tools/FrontendSession'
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
import { cn } from '@/lib/utils'

/**
 * Frontend Auth Configuration
 * Language: en-US
 * Style: Cinematic Dark (Gold & Obsidian)
 */

// Login Route
const LOGIN_ROUTE = '/customerlogin'

// Auth Dialog State Management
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
 * Get the current session token
 */
export function getToken(): string | null {
  const session = useUserSession.getState()
  return session.token || null
}

/**
 * Clear local authentication state
 */
export function clearAuth(): void {
  useUserSession.getState().reset()
}

/**
 * Handle 401 Unauthorized errors
 * Triggers the login prompt dialog unless already on the login page
 */
export function handleUnauthorized(): void {
  clearAuth()
  
  if (typeof window !== 'undefined' && window.location.pathname.includes(LOGIN_ROUTE)) {
    return
  }
  
  useAuthDialog.getState().open()
}

/**
 * AuthExpiredDialog Component
 * Styled to match the premium dark theme with gold accents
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
        className={cn(
          "fixed bottom-4 right-4 left-auto top-auto translate-x-0 translate-y-0",
          "w-full max-w-[400px] border-border bg-card shadow-card-lg animate-float-up-reveal",
          "sm:rounded-lg"
        )}
      >
        <DialogHeader>
          <DialogTitle className="font-header text-xl tracking-tight text-foreground">
            INITIALIZE ACCOUNT
          </DialogTitle>
          <DialogDescription className="font-body text-muted-foreground">
            You can log in with a test account to experience the full range of features and cinematic visuals.
          </DialogDescription>
        </DialogHeader>
        <DialogFooter className="mt-4 flex gap-2">
          <Button 
            variant="outline" 
            onClick={close}
            className="border-border hover:bg-secondary hover:text-foreground transition-colors font-body"
          >
            Maybe Later
          </Button>
          <Button 
            onClick={handleLogin}
            className={cn(
              "bg-primary text-primary-foreground font-semibold px-6",
              "hover:bg-accent hover:shadow-glow active:scale-95 transition-all duration-200"
            )}
          >
            Go to Login
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  )
}