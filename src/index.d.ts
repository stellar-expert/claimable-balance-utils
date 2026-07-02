import type {Claimant, xdr} from '@stellar/stellar-sdk'

export type ClaimableBalanceStatus = 'available' | 'pending' | 'expired' | 'unfeasible'

export interface XdrClaimant {
    destination: string | xdr.AccountId
    predicate: xdr.ClaimPredicate
}

export interface ParsedClaimant {
    destination: string
    predicate: string
}

/**
 * Parse claimable balance condition and return formatted human-friendly predicate
 * @param claimant - Claimant condition with destination and predicate
 */
export function xdrParseClaimant(claimant: XdrClaimant): ParsedClaimant

/**
 * Detect the status of a claimable balance at any given point in time based on claim conditions
 * @param claimant - Claimant condition with destination and predicate
 * @param pointInTime - Specific point in time (now by default)
 */
export function getClaimableBalanceClaimStatus(claimant: Claimant, pointInTime?: string | Date): ClaimableBalanceStatus