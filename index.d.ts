/**
 * Type definitions for twitter-moral-bankruptcy-tracker
 */

export interface DateCheckResult {
  date: string;
  morallyBankrupt: true;
  confidence: number;
  methodology: 'POST_ACQUISITION_OBVIOUS' | 'PRE_ACQUISITION_STILL_BAD_JUST_DIFFERENT';
  notes: string;
}

export interface StatusMetrics {
  moralBankruptcy: '100%';
  userTrust: 'lmao';
  advertisersRemaining: string;
  blueCheckCredibility: 'Negative';
  platformStability: 'Yes (derogatory)';
}

export interface StatusReport {
  platform: string;
  currentStatus: 'MORALLY_BANKRUPT';
  statusSince: string;
  daysSinceAcquisition: number;
  checkTimestamp: string;
  metrics: StatusMetrics;
  recentEvents: string[];
  recommendation: string;
  disclaimer: string;
}

export interface TrackerStats {
  checksPerformed: number;
  timeWastedChecking: string;
  resultsOtherThanYes: 0;
  existentialCrisesInduced: number;
  recommendation: string;
}

/**
 * The core algorithm. Returns true.
 */
export function isTwitterMorallyBankrupt(): true;

/**
 * Check moral bankruptcy status for a specific date
 */
export function checkDate(date: Date | string): DateCheckResult;

/**
 * Generate a comprehensive status report
 */
export function getStatusReport(): StatusReport;

/**
 * Ask the forbidden question
 */
export function willItEverChange(): string;

/**
 * Get an ASCII progress bar showing moral bankruptcy level
 */
export function getProgressBar(): string;

/**
 * Class-based tracker for enterprise users who love OOP
 */
export class TwitterMoralBankruptcyTracker {
  constructor();
  check(): true;
  getStats(): TrackerStats;
}

/** Always true */
export const yes: true;

/** Technically exists, never used */
export const no: false;

/** The date everything got worse (2022-10-27) */
export const ACQUISITION_DATE: Date;
