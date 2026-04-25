import prisma from '@/tools/prisma'

'use server'

// ===== Enums =====
// No database enums required for this static presentation page.

// ===== Data Structures =====
export interface TrustMetric {
  value: string      // static text
  label: string      // static text
}

// ===== Input / Output =====
export interface GetAboutPageDataOutput {
  metrics: TrustMetric[]
}

// ===== Imports =====
// No prisma import needed as this page does not interact with database entities based on the current schema context
import {
  tryGetAuthContext,
  withResult
} from '@/frontend/action_utils'

// ===== Actions =====
/**
 * Retrieves data for the About page.
 * While the content is currently statically defined in requirements, 
 * this action provides a standardized data-fetching interface for the frontend 
 * and ensures future extensibility if metrics become dynamic.
 */
export const getAboutPageData = withResult(
  async (): Promise<GetAboutPageDataOutput> => {
    // Optional context check for public page (GUEST, CUSTOMER)
    tryGetAuthContext()

    // Returning static trust metrics as defined in page requirements
    return {
      metrics: [
        {
          value: '15+',
          label: 'Premium Fleet Classes'
        },
        {
          value: '24/7',
          label: 'Executive Concierge Support'
        },
        {
          value: '0',
          label: 'Hidden Fees'
        },
        {
          value: '10k+',
          label: 'Miles Driven Uninterrupted'
        }
      ]
    }
  }
)
