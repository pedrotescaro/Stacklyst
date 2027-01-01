# Evaluator and duel rules

This document is the functional reference for evaluator applications and code battles.

## Code evaluators

### Application and approval

To apply, a profile must:

1. complete at least one full trail **or** have at least **1,000 XP**;
2. write a motivation of at least **80 characters**;
3. declare at least one technology that exists in the duels open to evaluation.

Approval is not a direct promotion. An administrator has to review a pending application and record a justification of at least 20 characters. The server applies the criteria again before approving; the generic roles screen does not promote a user without an approved application.

### Work, levels and consequences

- The queue shows only duels in the technologies approved for that evaluator.
- Each completed evaluation grants **10 XP** and increments the evaluation counter.
- Every evaluator starts with a reputation of **100**.
- **Beginner** level: the starting default.
- **Trusted** level: 10 evaluations and a minimum reputation of 80.
- **Specialist** level: 50 evaluations and a minimum reputation of 90.
- Administrative warning: minus 10 points, with a mandatory justification.
- Reputation from 60 to 79: profile under observation (`PROBATION`).
- Reputation below 60: profile suspended, with no access to new evaluations.
- Serious violations can lead to immediate suspension or revocation. Reinstatement is a justified administrative action and restores the minimum reputation to 80.

Administrators can evaluate any technology. Participants can never evaluate their own duel.

Evaluator profiles created before this policy are migrated with TypeScript, JavaScript and Python as initial specialties, so that evaluations in progress are not interrupted; the administrator can require a new application to change that scope.

## Code duels

### Direct invitation

- A profile can challenge another with the **Desafiar** (Challenge) button on the profile.
- The invitation stays pending for **72 hours**.
- The challenged person can accept or decline. Declining or ignoring an invitation does not reduce XP, change reputation or apply a cooldown.
- When creating the invitation, the challenger can choose to publish the same challenge in the arena if the 72 hours end without an acceptance. Without that option, the invitation simply expires.
- When published automatically, the duel stays available in the arena for **24 hours**.

### Battle and abandonment

- After the invitation is accepted or an opponent joins from the arena, both have **2 hours** to submit a solution.
- A win grants **50 XP** once; a loss does not remove XP.
- With no submissions, the duel closes without a winner. With a single eligible submission, that participant wins.
- The penalty is for a commitment made and abandoned, not for an unsolicited invitation: each missing solution after joining a duel increments the abandonment counter.
- On the third abandonment in a row, the profile gets a **24-hour** cooldown before starting or joining another duel. Submitting a solution resets the streak of abandonments.
- Technical ties go to a human evaluator authorized in the duel's technology.

The hourly maintenance expires invitations, publishes the authorized challenges, resolves the arena wait and closes duels whose deadline has passed.
