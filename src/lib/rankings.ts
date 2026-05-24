/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export const getRankByLevel = (level: number) => {
  if (level < 2) return 'Rookie Analyst';
  if (level < 3) return 'Threat Observer';
  if (level < 4) return 'Scam Hunter';
  if (level < 5) return 'Security Investigator';
  if (level < 6) return 'Digital Defender';
  if (level < 7) return 'Cyber Sentinel';
  if (level < 8) return 'Threat Intelligence Specialist';
  return 'Elite Phishing Hunter';
};

export const getNextRankLevel = (level: number) => {
  if (level < 2) return 2;
  if (level < 3) return 3;
  if (level < 4) return 4;
  if (level < 5) return 5;
  if (level < 6) return 6;
  if (level < 7) return 7;
  if (level < 8) return 8;
  return level;
};
