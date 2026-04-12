/**
 * OAuth Types - Claude-specific OAuth/account/referral payloads used by the CLI.
 */

export type SubscriptionType = 'max' | 'pro' | 'team' | 'enterprise'

export type RateLimitTier = string

export type BillingType =
  | 'stripe_subscription'
  | 'stripe_subscription_contracted'
  | 'apple_subscription'
  | 'google_play_subscription'
  | string

export type OrganizationType =
  | 'claude_max'
  | 'claude_pro'
  | 'claude_team'
  | 'claude_enterprise'
  | string

export interface OAuthTokenAccount {
  uuid: string
  emailAddress: string
  organizationUuid?: string
}

export interface OAuthTokens {
  accessToken: string
  refreshToken: string | null
  expiresAt: number | null
  scopes?: string[]
  subscriptionType: SubscriptionType | null
  rateLimitTier: RateLimitTier | null
  profile?: OAuthProfileResponse
  tokenAccount?: OAuthTokenAccount
}

export interface OAuthTokenExchangeResponse {
  access_token: string
  refresh_token?: string
  token_type?: string
  expires_in: number
  scope?: string
  account?: {
    uuid: string
    email_address: string
  }
  organization?: {
    uuid: string
  }
}

export interface OAuthProfileResponse {
  account: {
    uuid: string
    email: string
    display_name?: string | null
    created_at?: string
  }
  organization: {
    uuid: string
    organization_type?: OrganizationType | null
    rate_limit_tier?: RateLimitTier | null
    has_extra_usage_enabled?: boolean | null
    billing_type?: BillingType | null
    subscription_created_at?: string | null
  }
}

export interface UserRolesResponse {
  organization_role?: string | null
  workspace_role?: string | null
  organization_name?: string | null
}

export type ReferralCampaign = 'claude_code_guest_pass' | string

export interface ReferrerRewardInfo {
  amount_minor_units: number
  currency: string
}

export interface ReferralEligibilityResponse {
  eligible: boolean
  campaign?: ReferralCampaign
  remaining_passes?: number | null
  referrer_reward?: ReferrerRewardInfo | null
}

export interface ReferralRedemptionsResponse {
  redemptions?: Array<Record<string, unknown>>
}
