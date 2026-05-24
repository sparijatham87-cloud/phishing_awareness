/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Scenario } from '../types';

export const scenarios: Scenario[] = [
  {
    id: 1,
    category: "Banking",
    sender: "Chase Online Security",
    senderEmail: "no-reply@chase-alerts-security.com",
    subject: "Urgent: Unusual Login Activity Detected",
    body: "Dear customer, we detected an unusual login to your account from a new location. For your protection, we have temporarily restricted access. Please verify your identity immediately to resume access.",
    timestamp: "Today, 10:45 AM",
    isPhishing: true,
    difficulty: "Beginner",
    hoverUrl: "http://chase.com/security/verify",
    actualUrl: "http://chase-login-auth.net/verify-account",
    clues: [
      "Suspicious sender domain (chase-alerts-security.com is not chase.com)",
      "Urgent and threatening language designed to cause panic",
      "Generic greeting ('Dear customer') instead of your name",
      "Link destination mismatch in the URL"
    ],
    explanation: "Real banks always use their official domain. They rarely use urgent, threatening language and usually address you by name if they have a relationship with you.",
    riskLevel: "High",
    psychologyUsed: ["Urgency", "Fear"],
    tacticsUsed: ["Domain Spoofing", "Credential Theft"],
    forensics: {
      headers: "Received: from mx-out.chase-alerts-security.com ([104.24.12.33])\nFrom: \"Chase Online Security\" <no-reply@chase-alerts-security.com>\nTo: <user@example.com>\nSubject: Urgent: Unusual Login Activity Detected\nDate: Sat, 23 May 2026 10:45:01 +0000\nMessage-ID: <882193-as-9912@chase-alerts-security.com>\nX-Mailer: PHP/7.4.3",
      senderIP: "104.24.12.33",
      domainAge: "3 days",
      sslStatus: "None",
      returnPath: "bounce-handler@trash-mail.net"
    }
  },
  {
    id: 2,
    category: "Social Media",
    sender: "Instagram Support",
    senderEmail: "verify@meta-security-hub.net",
    subject: "Action Required: Copyright Infringement Notice",
    body: "One of your recent posts has been flagged for copyright infringement. If you do not appeal this decision within 24 hours, your account will be permanently deleted. Click below to verify your account and appeal.",
    timestamp: "2 hours ago",
    isPhishing: true,
    difficulty: "Intermediate",
    hoverUrl: "https://instagram.com/copyright/appeal",
    actualUrl: "https://ig-help-center-appeal.xyz/login",
    clues: [
      "Unofficial '.xyz' top-level domain",
      "Extreme urgency (24 hours)",
      "Threat of account deletion to induce panic",
      "Login page on a non-Instagram domain"
    ],
    explanation: "Social media platforms usually notify you within the app for copyright issues. They don't use external .xyz domains for appeals.",
    riskLevel: "High",
    psychologyUsed: ["Fear", "Urgency"],
    tacticsUsed: ["Social Engineering", "Credential Theft"],
    forensics: {
      headers: "Received: from mail.meta-security-hub.net ([45.132.88.9])\nFrom: \"Instagram Support\" <verify@meta-security-hub.net>\nTo: <user@example.com>\nSubject: Action Required: Copyright Infringement Notice\nDate: Sat, 23 May 2026 08:30:15 +0000\nMessage-ID: <ig-copyright-992bz@meta-security-hub.net>",
      senderIP: "45.132.88.9",
      domainAge: "12 days",
      sslStatus: "Self-Signed",
      returnPath: "admin@meta-security-hub.net"
    }
  },
  {
    id: 3,
    category: "Workplace",
    sender: "HR Department",
    senderEmail: "payroll@company-internal.com",
    subject: "Mandatory: Please review your Q1 Payroll Update",
    body: "Hi Team,\n\nPlease find the attached confidential document regarding the new Q1 payroll structure and bonus eligibility. All employees must acknowledge receipt by end of day.\n\nThank you,\nHR Department",
    timestamp: "Today, 9:15 AM",
    isPhishing: true,
    difficulty: "Advanced",
    attachment: {
      name: "Q1_Payroll_Update.zip",
      type: "zip",
      isMalicious: true
    },
    clues: [
      "Generic sender name ('HR Department') instead of a specific person",
      "Suspicious .zip attachment which could contain malware",
      "Internal communication coming from an external-looking domain",
      "Strict 'end of day' deadline"
    ],
    explanation: "Malicious .zip or .exe files are common ways to deliver ransomware. Always verify the sender before opening internal-looking attachments.",
    riskLevel: "Critical",
    psychologyUsed: ["Authority", "Curiosity"],
    tacticsUsed: ["Malware Distribution", "Spear Phishing"],
    forensics: {
      headers: "Received: from relay-internal.com ([212.44.81.202])\nFrom: \"HR Department\" <payroll@company-internal.com>\nTo: <all-staff@company.com>\nSubject: Mandatory: Please review your Q1 Payroll Update\nDate: Sat, 23 May 2026 09:15:00 +0000\nMessage-ID: <pr-99218-hr@company-internal.com>",
      senderIP: "212.44.81.202",
      domainAge: "1 week",
      sslStatus: "Expired",
      returnPath: "attacker-c2@dark-web.onion"
    }
  },
  {
    id: 4,
    category: "Crypto",
    sender: "Binance Security",
    senderEmail: "alerts@binance.com",
    subject: "New IP Login: Was this you?",
    body: "A login was detected from a new IP address (192.168.1.1) in Moscow, Russia. If this wasn't you, please secure your account immediately.",
    timestamp: "Today, 11:30 AM",
    isPhishing: false,
    difficulty: "Intermediate",
    clues: [],
    explanation: "This is a legitimate security alert. The sender matches the official domain and it provides a real security notification without asking for your password directly.",
    riskLevel: "Low",
    psychologyUsed: ["Vigilance"],
    tacticsUsed: ["Legitimate Security Alert"]
  },
  {
    id: 5,
    category: "Education",
    sender: "Student Finance",
    senderEmail: "grants@student-portal-verify.org",
    subject: "Approved: Your $1,200 Student Grant Disbursement",
    body: "Congratulations! Your application for the supplemental COVID-19 relief grant has been approved. To claim your $1,200 payment, please log in to the portal and confirm your direct deposit details.",
    timestamp: "Yesterday",
    isPhishing: true,
    difficulty: "Intermediate",
    hoverUrl: "https://university.edu/grants",
    actualUrl: "https://edu-relief-portal-claim.com/disbursement",
    clues: [
      "Appeals to financial need",
      "Uses a lookalike domain (student-portal-verify.org)",
      "Offers 'free money' to lure victims",
      "Asking for bank details on an external portal"
    ],
    explanation: "Educational grants are never disbursed through unsolicited external portals. Always log in directly through your official university website.",
    riskLevel: "High",
    psychologyUsed: ["Greed", "Financial Relief"],
    tacticsUsed: ["Financial Scam", "Credential Theft"]
  },
  {
    id: 6,
    category: "Smishing",
    sender: "+1 (555) 019-9283",
    senderEmail: "SMS Message",
    subject: "USPS: Delivery Failure",
    body: "[USPS ALERT] Your package has arrived at our warehouse but cannot be delivered due to an incomplete address. Please update your details here: https://usps-track-info.link/address-update",
    timestamp: "Just now",
    isPhishing: true,
    difficulty: "Beginner",
    actualUrl: "https://usps-track-info.link/address-update",
    clues: [
      "SMS phishing is called Smishing",
      "Suspicious temporary link (usps-track-info.link)",
      "Unsolicited text message from an unknown mobile number",
      "Posing as a government agency"
    ],
    explanation: "USPS will never text you to update an address unless you have specifically signed up for tracking alerts for a known package.",
    riskLevel: "High",
    psychologyUsed: ["Convenience", "Fear of Loss"],
    tacticsUsed: ["Smishing", "Brand Impersonation"]
  },
  {
    id: 7,
    category: "QR Phishing",
    sender: "Table QR Code",
    senderEmail: "Physical Sticker",
    subject: "Scan to View Menu",
    body: "Scan this QR code to view our digital menu and get a 10% discount on your order today!",
    timestamp: "Now",
    isPhishing: true,
    difficulty: "Advanced",
    actualUrl: "https://delicious-menu-access.net/order?scan=882",
    clues: [
      "QR code phishing is called Quishing",
      "The URL hidden in the QR code is an external suspicious domain",
      "Lures users with a 10% discount",
      "Malicious QR stickers can be placed over legitimate ones"
    ],
    explanation: "Attackers place fake QR stickers over real ones in public places like restaurants to lead users to phishing sites that steal payment details.",
    riskLevel: "Medium",
    psychologyUsed: ["Incentive", "Trust"],
    tacticsUsed: ["Quishing", "Tampering"]
  },
  {
    id: 8,
    category: "Software",
    sender: "Microsoft Team",
    senderEmail: "no-reply@microsoft.com",
    subject: "Unusual sign-in activity",
    body: "We detected something unusual about a recent sign-in to the Microsoft account. Review recent activity.",
    timestamp: "10:00 AM",
    isPhishing: false,
    difficulty: "Beginner",
    clues: [],
    explanation: "This is a standard Microsoft security alert. It comes from the verified domain and the link points to the official security dashboard.",
    riskLevel: "Low",
    psychologyUsed: ["Security Awareness"],
    tacticsUsed: ["Legitimate Security Alert"]
  },
  {
    id: 9,
    category: "Delivery",
    sender: "FedEx Express",
    senderEmail: "delivery@fedex-express-track.com",
    subject: "Final Notice: Your shipment is on hold",
    body: "Your shipment #FX7721 is being held at our local distribution center. A customs fee of $1.99 is required for final delivery. Pay now to avoid return to sender.",
    timestamp: "Today, 2:00 PM",
    isPhishing: true,
    difficulty: "Intermediate",
    hoverUrl: "https://fedex.com/pay-customs",
    actualUrl: "https://fedex-customs-payment-auth.net/pay",
    clues: [
      "Lookalike domain (fedex-express-track.com)",
      "Small fee ($1.99) to lower the victim's guard",
      "Threat of 'return to sender' creates urgency",
      "Impersonating a well-known shipping company"
    ],
    explanation: "Large shipping companies rarely ask for small amounts via email links. Always check your tracking number on the official website directly.",
    riskLevel: "Medium",
    psychologyUsed: ["Urgency", "Inconvenience"],
    tacticsUsed: ["Financial Scam", "Brand Impersonation"]
  },
  {
    id: 10,
    category: "Workplace",
    sender: "CEO / Executive",
    senderEmail: "ceo.exec@company-internal-mail.com",
    subject: "Urgent: Quick Request (In a Meeting)",
    body: "Hi, I'm currently in a meeting and need you to handle something urgently. Can you purchase 5x $100 Apple gift cards for a client and send me the codes? I'll reimburse you by end of day. Don't call me, just reply here.",
    timestamp: "30 mins ago",
    isPhishing: true,
    difficulty: "Advanced",
    clues: [
      "CEO impersonation (Business Email Compromise - BEC)",
      "Unusual request (buying gift cards)",
      "Discouraging verification ('Don't call me')",
      "Artificial urgency from a high-authority figure"
    ],
    explanation: "This is a classic 'Boss Scam' or BEC attack. No CEO will ever ask an employee to buy gift cards as a business expense.",
    riskLevel: "Critical",
    psychologyUsed: ["Authority", "Urgency"],
    tacticsUsed: ["BEC (Business Email Compromise)", "Social Engineering"]
  }
];
