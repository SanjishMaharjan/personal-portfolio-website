---
title: Microsoft Issues Over 1,300 Fixes and Warns of Active Exchange Zero-Day
excerpt: Microsoft's December 2026 Patch Tuesday fixes over 1,300
  vulnerabilities while warning of an actively exploited Exchange zero-day.
date: 2026-12-09T12:47:40.335Z
author: Sanjish Maharjan
category: cybersecurity
tags:
  - Cybersecurity
  - Microsoft
  - Patch Tuesday
  - Vulnerabilities
  - Exchange Server
featured: false
status: published
origin: ai-assisted
sources:
  - title: Microsoft Patches 1,300+ Flaws, Warns of Exchange Zero-Day
    url: https://krebsonsecurity.com/2026/12/microsoft-patches-1300-flaws-warns-of-exchange-zero-day
    publisher: Krebs on Security
---

Microsoft released updates to address more than 1,300 security flaws in Windows and connected software, marking the second-largest Patch Tuesday in the company's history. The updates fix 1,326 vulnerabilities, including 105 classified as critical, which allow attackers to gain remote control over vulnerable machines with minimal user interaction.

## Active Exchange Zero-Day Exploitation

Microsoft warned that attackers are actively exploiting a cross-site scripting vulnerability in Outlook Web Access (OWA), tracked as CVE-2026-145693. Rapid7 senior manager Adam Barnett stated that an attacker can exploit the issue by sending an email containing a malicious script to an Exchange Server. When a user views the email via OWA, the attacker gains the ability to read or send mail acting as the victim.

Microsoft has re-enabled a temporary mitigation previously utilized for a separate Exchange zero-day (CVE-2026-42897) in July, but it has not supplied a target date for a permanent patch. Ivanti vice president of product management Chris Goettl noted that because administrators were previously instructed to remove that earlier mitigation, it will not re-apply automatically, meaning admins must manually verify server mitigation statuses. Additionally, Goettl stated that Exchange Server 2016 and 2019 will not receive a permanent fix, and Microsoft recommends treating those versions as permanently vulnerable.

The mitigation introduces known operational side effects: printing calendars in OWA stops functioning, inline images might fail to display, published calendars could return an HTTP 500 error, and the OWACalendar.Proxy health check may report an unhealthy status.

## Exploited Azure API and IIS Flaws

Another flaw under active attack is CVE-2026-139934, a critical vulnerability in Azure API Management carrying a 9.8 CVSS severity rating. Although Microsoft released a patch for the issue, attackers have used the vulnerability to compromise API credentials. Affected organizations must rotate these credentials to fully secure their environments.

Additionally, the SANS Internet Storm Center highlighted CVE-2026-145705, a patch for the "iisbleed" flaw. This issue allows attackers to easily extract sensitive secrets, such as web.config files, from Microsoft IIS web servers.

## Impact of Automated Vulnerability Discovery

Microsoft attributes the massive volume of monthly updates to advancements in artificial intelligence. Tenable senior staff research engineer Satnam Narang observed that if monthly patch volumes continue at recent averages of around 1,269 CVEs, Microsoft could patch between 12,000 and 15,000 CVEs in 2027. Narang noted, however, that the subset of vulnerabilities actively exploited or directly impacting most individual organizations remains relatively small by comparison.
