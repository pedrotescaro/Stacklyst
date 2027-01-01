# Academic catalog of use cases

This is the canonical numbering of the diagrams and of the seminar: **24 use cases**, all present in the overview. The remaining numbers from the academic delivery were preserved to keep the references, so they do not form a sequence without gaps. Related operations were brought together into goals and variants; the numbers of absorbed cases do not represent additional cases. The consolidation table allows the change to be traced. In the traceability notes, RF identifies a functional requirement and RN a business rule of that delivery.

Criterion based on Guedes, section 3.4 and chapter 3: a use case represents a goal or a relevant reused behavior; routes, screens, session validation, persistence, synchronization and running a mobile client do not automatically generate independent cases. UC012 is an optional extension requested by the user; UC028 and UC029 are reused evaluation behaviors, kept to make include and extend explicit. All three are counted in the 24 cases.

The Cxx scenarios of the implementation notebook remain technical slices and are not counted as academic use cases. The scope of this modeling excludes Mundinho at the group's request and does not include communities/guilds. The game is still explained in the technical manual, without introducing cases into the general diagram. Sign-up, login and recovery use User and can happen without a session; protected actions require authentication according to their preconditions.

| ID    | Use case                                | Area               |
| ----- | --------------------------------------- | ------------------ |
| UC001 | Register an account                     | Account and access |
| UC002 | Log in                                  | Account and access |
| UC003 | Manage profile and preferences          | Profile            |
| UC004 | Consult and select a trail              | Trails             |
| UC005 | Study a lesson                          | Trails             |
| UC006 | Solve an exercise                       | Trails             |
| UC007 | Consult progress and recognition        | Trails             |
| UC008 | Fight a programming duel                | Duels              |
| UC010 | Submit a duel solution                  | Duels              |
| UC012 | Consult exercise help                   | Trails             |
| UC013 | Manage one's own post                   | Community          |
| UC014 | Consult and interact with the community | Community          |
| UC015 | Manage events and challenges            | Events             |
| UC016 | Evaluate an authorized duel             | Evaluators         |
| UC017 | Manage a company and its jobs           | Recruiting         |
| UC019 | Manage users and resources              | Administration     |
| UC021 | Follow notifications                    | Personal features  |
| UC022 | Apply for a job                         | Recruiting         |
| UC023 | Take part in an event                   | Events             |
| UC024 | Request accreditation as an evaluator   | Evaluators         |
| UC026 | Manage applications                     | Recruiting         |
| UC028 | Grade an answer                         | Trails             |
| UC029 | Run code and tests                      | Trails             |
| UC038 | Exchange private messages               | Personal features  |

## UC001 — Register an account

Goal: Register an account. Main actor: User.

### Main flow

Description: Create an individual account to access authenticated functions. Type: Operation Initiating actor or calling case: User Secondary actors: Identity provider Preconditions: User without an authenticated session. The availability of the email and of the username is checked during the flow. Postconditions: Initial identity and profile created; the user can log in. Inputs: Username, email, password and allowed optional fields. Outputs: Sign-up confirmation or errors by field. Main Flow

1. The user opens the sign-up screen and enters the requested data.
2. Stacklyst validates format, password strength and uniqueness.
3. The system asks the authentication service to create the identity.
4. After confirmation, Stacklyst creates the local record and the initial profile.
5. The system confirms the sign-up and directs the user to the appropriate access. Alternative Flows • A1 — Invalid data: the system highlights the field without creating the account. • A2 — Existing email or username: the system refuses the duplicate. • A3 — Service unavailable: the system reports a temporary failure without exposing details.

Implementation: `src/app/api/auth/register/route.ts`. Related technical scenarios: C01. Related rules: R01, R02.

## UC002 — Log in

Goal: Log in. Main actor: User.

### Main flow

Description: Allow the user to log in and start a session with the permissions of their account. Type: Operation Initiating actor or calling case: User Secondary actors: Identity provider Preconditions: Existing account that is not blocked. Postconditions: Valid session created; authorized routes become available. Inputs: Credential or OAuth provider. Outputs: Session, basic profile and redirect. Main Flow

1. The user opens the login screen and enters their credentials or selects an identity provider.
2. Stacklyst sends the request to the authentication service.
3. The service verifies the identity and returns the result.
4. Stacklyst creates/updates session cookies and loads the role.
5. The system redirects to the allowed area. Alternative Flows • A1 — Invalid credential: the system keeps the session closed. • A2 — OAuth provider not configured: the system reports unavailability. • A3 — Temporary connection: the system allows a new attempt without revealing a secret.

### Variant 1 — End the session

Description: End the current session and return to the public area. Type: Operation Initiating actor: Authenticated user, including Evaluator, Administrator and Recruiter. Secondary actors: Identity provider. Preconditions: User with an active session. Postconditions: Session ended and local authentication state removed; new protected operations require authentication. Inputs: Log out request and current session. Outputs: Confirmation that the session ended or information about the failure. Main Flow

1. The user asks to log out.
2. Stacklyst asks the identity provider to end the session.
3. After confirmation, the system removes the local authentication state.
4. The system presents the public area and requires a new login for protected functions. Alternative Flows • A1 — Session already ended: the system presents the public area. • A2 — Failure when ending the session: the system reports the failure, without confirming success, and allows a new attempt. Traceability: RF003; RN017 and RN025. Interface reference: existing Sair da conta (Log out) action. Represented in views UC00 and UC01 of the Astah project.

### Variant 2 — Confirm and recover access

Description: Confirm and recover access. Main actor: Account holder Preconditions: Token or recovery request that corresponds to the person's own account Postconditions: The holder receives the result of the flow, without exposing the previous password Main flow

1. Request confirmation or recovery
2. Process the link in the authorized flow
3. Check the token and the necessary data
4. Complete access or the password change according to the result Alternative flows: An invalid/expired token and a provider failure must have their own handling

Implementation: `src/app/api/auth/reset-password/route.ts`; `src/lib/auth.ts`. Related technical scenarios: C02, C03. Related rules: R01, R02, R03.

## UC003 — Manage profile and preferences

Goal: Manage profile and preferences. Main actor: User.

### Main flow

Description: Consult and update allowed data of one's own profile. Type: Configuration Initiating actor or calling case: Authenticated user Secondary actors: None. Preconditions: Authenticated user. Postconditions: Valid fields persisted and public profile updated. Inputs: Bio, avatar, banner, pronouns and other supported fields. Outputs: Updated profile or validation errors. Main Flow

1. The user opens their own profile or the settings.
2. Stacklyst shows the editable data and the current view.
3. The user changes fields and confirms.
4. The system validates ownership, format and limits and persists the data.
5. Stacklyst reloads the profile and confirms the update. Alternative Flows • A1 — User without permission: the system denies changes to someone else's profile. • A2 — Invalid field: the system preserves the previous data. • A3 — Upload unavailable: the system keeps the previous image.

### Variant 1 — Consult a public profile

Description: Consult a public profile. Initiating actor: Authenticated user. Preconditions and authorization: Private account data is not part of the public response. Main Flow

1. Select a user.
2. Consult the profile and public indicators. Postconditions: Query result presented or authorized change confirmed to the user, according to the requested operation. Alternative Flows • A1 — Insufficient session or permission: refuse access to the protected operation and state the condition, without applying the requested change. • A2 — Invalid data, unavailable resource or processing failure: report the result and allow correction or a new attempt; do not present success without confirmation. Traceability: RF037, RF038. Implementation reference: src/app/profile/[username]; src/app/api/profile/[username].

### Variant 2 — Follow or unfollow a user

Description: Follow or unfollow a user. Initiating actor: Authenticated user. Preconditions and authorization: The action uses the authenticated identity and the FollowService rules. Main Flow

1. Select a user.
2. Toggle following.
3. Confirm the state. Postconditions: Query result presented or authorized change confirmed to the user, according to the requested operation. Alternative Flows • A1 — Insufficient session or permission: refuse access to the protected operation and state the condition, without applying the requested change. • A2 — Invalid data, unavailable resource or processing failure: report the result and allow correction or a new attempt; do not present success without confirmation. Traceability: Extension: social relations. Implementation reference: src/app/explore/page.tsx; src/app/api/users/[id]/follow.

### Variant 3 — Configure personal preferences

Description: Configure personal preferences. Initiating actor: Authenticated user. Preconditions and authorization: Local preferences do not represent a permission change on the server. Main Flow

1. Open the settings.
2. Change the appearance, sounds or supported language.
3. Apply the preference. Postconditions: Query result presented or authorized change confirmed to the user, according to the requested operation. Alternative Flows • A1 — Insufficient session or permission: refuse access to the protected operation and state the condition, without applying the requested change. • A2 — Invalid data, unavailable resource or processing failure: report the result and allow correction or a new attempt; do not present success without confirmation. Traceability: Extension: preferences. Implementation reference: src/app/settings/page.tsx.

### Variant 4 — Personalize the avatar

Description: Personalize the avatar. Initiating actor: Authenticated user. Preconditions and authorization: The change belongs to one's own account. Main Flow

1. Choose the avatar's features.
2. Save the configuration.
3. View the updated profile. Postconditions: Query result presented or authorized change confirmed to the user, according to the requested operation. Alternative Flows • A1 — Insufficient session or permission: refuse access to the protected operation and state the condition, without applying the requested change. • A2 — Invalid data, unavailable resource or processing failure: report the result and allow correction or a new attempt; do not present success without confirmation. Traceability: RF004. Implementation reference: src/app/avatar/AvatarCustomizer.tsx; src/app/api/avatar.

### Variant 5 — Block an account

Description: Block an account. Main actor: User Preconditions: Valid target identity and session Postconditions: The block influences queries and interactions Main flow

1. Request the block
2. Apply the interaction rule
3. Persist the block relation
4. Reflect restrictions in the affected flows Alternative flows: Hiding a button without filtering the APIs does not implement the rule

### Variant 6 — Send a compatible image

Description: Send a compatible image. Main actor: User Preconditions: Session and a file accepted by the upload route Postconditions: Media reference after the processed upload Main flow

1. Send the multipart request
2. Check size and type
3. Validate the file signature and processing
4. Persist it in storage and return a reference Alternative flows: The declared MIME type is not enough; this route accepts raster images and its own limit, not every type of attachment

Implementation: `src/app/api/upload/route.ts`; `src/app/settings/page.tsx`; `src/services/block.service.ts`; `src/services/follow.service.ts`; `src/services/profile-customization.service.ts`. Related technical scenarios: C22, C23, C24, C28, C54. Related rules: R01, R02, R03, R05, R06, R28, R93.

## UC004 — Consult and select a trail

Goal: Consult and select a trail. Main actor: User.

### Main flow

Description: Select a trail and start or resume the path. Type: Operation Initiating actor or calling case: Authenticated user Secondary actors: None. Preconditions: Authenticated user; trail available. Postconditions: Preference recorded and eligible lesson presented. Inputs: Language/trail and selected step. Outputs: Updated map and access to the next lesson. Main Flow

1. The user opens Trilhas (Trails) and consults the options.
2. Stacklyst loads progress, levels and locks.
3. The user selects the desired trail.
4. The system records the preference and determines the eligible step.
5. Stacklyst opens the lesson or presents the next step. Alternative Flows • A1 — Trail unavailable: the system prevents the start and states the reason. • A2 — Prerequisite not met: the system keeps the step locked. • A3 — Progress not loaded: the system does not overwrite existing data.

### Variant 1 — Consult the availability of knowledge

Description: Consult the availability of knowledge. Main actor: Student Preconditions: Nodes, paths and relations loaded Postconditions: Legitimate completed states are preserved Main flow

1. Load persisted states
2. Consult mandatory requirements
3. Derive availability/recommendation
4. Calculate the percentage and the next node Alternative flows: An empty path returns a safe percentage; a missing requirement is not ignored because of a recommendation

Implementation: `src/app/trails/TrailsContent.tsx`; `src/lib/learning/progress.ts`. Related technical scenarios: C04, C05. Related rules: R08, R09, R10.

## UC005 — Study a lesson

Goal: Study a lesson. Main actor: User.

### Main flow

Description: Load a lesson, validate access and present its content, interactive steps and progress to the interface. Type: Operation Initiating actor or calling case: Authenticated user Secondary actors: None. Preconditions: Authenticated user; existing and eligible lesson. Postconditions: Lesson content and progress presented after access is validated; exercises can be done. Inputs: Lesson identifier. Outputs: Content, steps and session progress. Main Flow

1. The user chooses an unlocked lesson in the trail.
2. Stacklyst resolves the identifier in the lesson registry.
3. The system checks the content and the state of the step.
4. The page presents the explanation, examples and the corresponding interaction.
5. The user goes through the steps and decides to solve the exercise or ask for optional help. Alternative Flows • A1 — Lesson that does not exist: the system presents a not found state. • A2 — Locked lesson: the system points to the prerequisite. • A3 — Failure when consulting progress: report unavailability without confirming completion.

### Variant 1 — Claim a special step of the trail

Description: Claim a special step of the trail. Main actor: Student Preconditions: Requirements of the corresponding claim met Postconditions: Claim associated with the specific rule Main flow

1. Request a checkpoint, chest or jump through its own route
2. Check the required evidence
3. Record an idempotent receipt
4. Return the confirmed benefit Alternative flows: Do not use generic quiz validation to answer a reward receipt

Implementation: `src/app/api/trails/chest/route.ts`; `src/lib/learning/lesson-progress.ts`. Related technical scenarios: C06, C13. Related rules: R11, R12, R14, R20, R21.

## UC006 — Solve an exercise

Goal: Solve an exercise. Main actor: User.

### Main flow

Description: Prepare and submit a solution for grading on the server, including UC028 Grade an answer. Extension point consult help: during preparation, UC012 can run if the user asks for help allowed by the mode. Testing code before submitting, in UC006, does not grant XP or complete the step. Type: Operation Initiating actor or calling case: Authenticated user Secondary actors: Code executor, through UC029 when the activity requires programming. Preconditions: Exercise available, prerequisites met and user authenticated to record the attempt. Postconditions: Attempt and feedback recorded when the write completes; XP and progress updated only if eligible. In a technical failure, no new correct answer is confirmed. Inputs: Answer, code, pairs, order, blanks, command or blocks. Outputs: Result, feedback, output and XP when applicable. Main Flow

1. The user prepares the solution. During this step, they can consult help through the extension point consult help.
2. The user submits the answer; Stacklyst checks completeness, access and prerequisites.
3. Stacklyst runs UC028 Grade an answer, which handles the activity type and returns the result.
4. The system records the attempt and, for an eligible first correct answer, the reward and the progress in the same operation.
5. Stacklyst presents feedback and confirmed progress; the user decides to continue or make a new attempt. Alternative Flows • A1 — Invalid data: the system asks for a correction before grading. • A2 — Executor unavailable or timeout: the system does not mark a correct answer or grant XP. • A3 — Incorrect answer: the system shows feedback and allows a new attempt. • A4 — Failure when saving: the system reports unavailability, preserves the solution and allows resending without duplicating the reward.

### Variant 1 — Test code before submitting

Description: Test code before submitting. Initiating actor: Authenticated user. Preconditions and authorization: A test run does not imply completion or XP. Main Flow

1. Prepare the code.
2. Request a test run.
3. Analyze the output and adjust the solution. Postconditions: Query result presented or authorized change confirmed to the user, according to the requested operation. Alternative Flows • A1 — Insufficient session or permission: refuse access to the protected operation and state the condition, without applying the requested change. • A2 — Invalid data, unavailable resource or processing failure: report the result and allow correction or a new attempt; do not present success without confirmation. Traceability: RF008, RF019. Implementation reference: src/app/api/exercises/[exerciseId]/run; src/app/api/duels/[id]/run.

Implementation: `src/app/api/lessons/[lessonId]/attempt/route.ts`; `src/lib/duels/judge.ts`; `src/lib/exercises/repository.ts`; `src/lib/learning/assessment.ts`; `src/lib/learning/lesson-progress.ts`. Related technical scenarios: C07, C08, C09, C10, C11, C37. Related rules: R12, R13, R14, R15, R16, R17, R18, R19, R25, R63, R64.

## UC007 — Consult progress and recognition

Goal: Consult progress and recognition. Main actor: User.

### Main flow

Description: Present XP, level, streak, trails, attempts and allowed achievements. Type: Analysis Initiating actor or calling case: Authenticated user Secondary actors: None. Preconditions: Valid session to consult one's own progress. Consulting another user's progress is limited to the information in their public profile. Postconditions: No mandatory change; consolidated view shown. Inputs: Optional user, period and trail. Outputs: Indicators and allowed history. Main Flow

1. The user opens the profile, trail or activity view.
2. Stacklyst identifies the holder and the viewing permissions.
3. The system consults XP, trails, streak, attempts and badges.
4. The data is consolidated without exposing private fields.
5. Stacklyst presents the current progress and the next milestones. Alternative Flows • A1 — Private profile or data that is not allowed: the system hides the field. • A2 — History unavailable: the system shows the last confirmed state. • A3 — Period without activity: the system returns a clear empty state.

### Variant 1 — Consult the XP ranking

Description: Show the global ranking or the ranking by language. Type: Analysis Initiating actor or calling case: Authenticated user Secondary actors: None. Preconditions: XP data available. Postconditions: Ranking shown without changing scores. Inputs: Optional language filter. Outputs: Position, user, XP, level and division when applicable. Main Flow

1. The user opens the ranking.
2. Stacklyst receives the global or language filter.
3. The system consults the highest XP values in the scope.
4. The position and the level shown are calculated.
5. Stacklyst presents the ranking and the available position. Alternative Flows • A1 — Invalid filter: the system uses a valid option or reports an error. • A2 — Empty ranking: the system shows a state without participants. • A3 — XP tie: order by ascending username and id.

### Variant 2 — Consult and issue an eligible credential

Description: Consult and issue an eligible credential. Main actor: Student Preconditions: Learning evidence recorded Postconditions: Credential linked to the evidence and version Main flow

1. Consult goals
2. Reconcile requirements in an authorized context
3. Issue an eligible snapshot once
4. Show the collection and validity Alternative flows: XP or declared study does not replace a requirement; a public read does not issue

### Variant 3 — Verify a public credential

Description: Verify a public credential. Main actor: User Preconditions: Credential identifier Postconditions: Verification shows the state of the record Main flow

1. Consult the identifier
2. Load the record and the snapshot
3. Check integrity and revocation
4. Present validity Alternative flows: An invalid ID, absence, revocation and integrity failure are not valid certificates

### Variant 4 — Generate a credential PDF

Description: Generate a credential PDF. Main actor: Holder, or a user without a session authorized by the flow Preconditions: Credential available for query/generation Postconditions: The PDF corresponds to the record that can be consulted Main flow

1. Request the document
2. Load the definition and valid data
3. Compose the PDF, visual signature and QR code
4. Return the document Alternative flows: The appearance of the signature is not a cryptographic signature and does not measure real hours

Implementation: `src/lib/credentials/pdf.ts`; `src/lib/credentials/repository.ts`; `src/lib/learning/rewards.ts`. Related technical scenarios: C14, C15, C16, C25. Related rules: R22, R23, R24, R25, R26, R27, R28.

## UC008 — Fight a programming duel

Goal: Fight a programming duel. Main actor: User.

### Main flow

Description: Make an open duel available with a language and a challenge from the catalog, waiting for another user to join. If there is already a compatible opening, the system can start the match in it. Type: Operation Initiating actor or calling case: Authenticated user Secondary actors: None. The second participant joins the duel through UC008. Preconditions: Authenticated user; supported language and a verifiable challenge from the catalog. Postconditions: Open duel in the PENDING state, linked to its creator and without an opponent, or a compatible duel started in the ACTIVE state. Inputs: Language and challenge from the catalog. There is no recipient to select. Outputs: Duel identifier, state and waiting period for a participant. Main Flow

1. The user opens the duels area, asks to create a duel and chooses a language and a challenge.
2. The system checks the session, the supported language and that the challenge exists in the catalog.
3. The system checks whether there is an opening from another user in the same language; if there is, it follows alternative A1.
4. Without a compatible opening, the system records the user as the creator of a PENDING duel, without an opponent, with a waiting period of up to 24 hours.
5. The system shows the open duel. The match starts when another user takes the opening through UC008, and lasts two hours. Alternative Flows • A1 — Compatible opening found: the system reserves the opening, records the user as the opponent and starts the existing duel, using that duel's challenge. • A2 — Invalid data or challenge: the system reports the error and asks for a correction before creating the duel. • A3 — Missing or expired session: the user has to log in to complete the request. • A4 — Wait expired: the opening is no longer eligible for matching; maintenance updates the state of the duel when it runs.

### Variant 1 — Join a duel

Description: Voluntarily join an open duel or use the quick queue to find an opening in the selected language. Type: Operation Initiating actor or calling case: Authenticated user Secondary actors: Authenticated user who created the duel, in the context of the other participant. Preconditions: Authenticated user; for direct entry, a pending duel created by another user with the opponent's place available. Postconditions: Place taken only once and duel ACTIVE, or a new PENDING wait when the quick queue does not find an opponent. Inputs: Duel chosen in direct entry or language selected in the quick queue. Outputs: Active duel with participants and a deadline, or confirmation of waiting for an opponent. Main Flow

1. The user selects an open duel and asks to join.
2. The system checks the session and confirms that the user is not the creator of that duel.
3. The system checks whether the duel is still pending and the opponent's place is available.
4. The system reserves the place conditionally to prevent two users from taking it at the same time.
5. The system records the opponent, activates the duel and presents the challenge and the two-hour deadline to the participants. Alternative Flows • A1 — Quick queue: the user chooses JavaScript, TypeScript or Python; the system looks for the oldest available pending opening in the same language, created by another user. If there is none, it creates a wait with a challenge from the catalog and a period of up to 24 hours. • A2 — Place taken or duel unavailable: the system reports that the entry cannot be completed. In the quick queue, it can look for another opening or create a wait. • A3 — One's own duel, missing session or unsupported language: the system refuses the entry and states the condition to correct.

### Variant 2 — Consult a duel result

Description: Consult a duel result. Initiating actor: Authenticated user. Preconditions and authorization: An active duel restricts access to participants, evaluators and administrators. Main Flow

1. Open an allowed duel.
2. Consult the state, one's own submissions and the available verdict. Postconditions: Query result presented or authorized change confirmed to the user, according to the requested operation. Alternative Flows • A1 — Insufficient session or permission: refuse access to the protected operation and state the condition, without applying the requested change. • A2 — Invalid data, unavailable resource or processing failure: report the result and allow correction or a new attempt; do not present success without confirmation. Traceability: RF020, RF021. Implementation reference: src/app/api/duels/[id]/route.ts; src/app/duels/[id].

### Variant 3 — Delete an eligible duel

Description: Delete an eligible duel. Initiating actor: Creator of the duel or authorized Administrator. Preconditions and authorization: Only the creator or an Administrator. Allowed states: PENDING, EXPIRED and CLOSED. Main Flow

1. The creator selects a duel.
2. Requests deletion.
3. The server validates state and ownership. Postconditions: Query result presented or authorized change confirmed to the user, according to the requested operation. Alternative Flows • A1 — Insufficient session or permission: refuse access to the protected operation and state the condition, without applying the requested change. • A2 — Invalid data, unavailable resource or processing failure: report the result and allow correction or a new attempt; do not present success without confirmation. Traceability: Extension: duel maintenance. Implementation reference: src/app/api/duels/[id]/route.ts.

Implementation: `src/lib/duels/resolution-policy.ts`; `src/services/duel.service.ts`. Related technical scenarios: C36, C38. Related rules: R61, R62, R64, R65, R66, R67, R68, R69, R70, R71.

## UC010 — Submit a duel solution

Goal: Submit a duel solution. Main actor: User.

### Main flow

Description: Run and record a solution to resolve the duel. Type: Operation Initiating actor or calling case: Duel participant Secondary actors: Code executor Preconditions: Authenticated participant, active duel within the deadline. Postconditions: Solution recorded and duel resolution processed when there are enough elements; a technical tie remains pending human evaluation. Inputs: Code and duel. Outputs: Test results and duel state. Main Flow

1. Send the code.
2. Check session, participant, state and deadline.
3. Stacklyst runs UC029 Run code and tests with the challenge's public and private tests.
4. Save the submission and apply the resolution policy.
5. Return the result without revealing private tests. Alternative Flows • A1 — Past the deadline or not a participant: deny the submission. • A2 — Executor unavailable: do not grant a win. • A3 — Technical tie: forward to human review.

Implementation: `src/lib/duels/judge.ts`. Related technical scenarios: C37. Related rules: R63, R64.

## UC012 — Consult exercise help

Goal: Consult exercise help. Main actor: User.

### Main flow

Description: Consult support material during UC006, at the extension point consult help, when the user asks for it and the mode allows it. Type: Analysis Initiating actor or calling case: Authenticated user Secondary actors: None. Preconditions: Exercise loaded. Postconditions: Material shown without an additional reward. Inputs: Mode and type of help. Outputs: Hint or documentation. Main Flow

1. Open an exercise and select the assistance mode.
2. Check whether the mode allows the requested help.
3. Open a hint or editorial documentation.
4. Stacklyst presents the editorial material that corresponds to the request.
5. The user interprets the guidance and returns to preparing the solution in UC006. Alternative Flows • A1 — The mode blocks help: change the mode or continue without help.

Implementation: `src/lib/exercises/repository.ts`. Related technical scenarios: C12. Related rules: R18, R19.

## UC013 — Manage one's own post

Goal: Manage one's own post. Main actor: User.

### Main flow

Description: Publish a question, content or code in the feed, writing the post and the XP reward in the same transaction. Type: Operation Initiating actor or calling case: Authenticated user Secondary actors: None. Preconditions: User authenticated and within the posting limit. Postconditions: Post and XP reward persisted in the same transaction; post shown in the feed after confirmation. Inputs: Title, body, language, code and optional image. Outputs: Post created or validation errors. Main Flow

1. The user opens the feed composer.
2. The user enters the content and confirms the post.
3. Stacklyst validates authentication, size, format and limit.
4. The system persists the post, its metadata and the XP reward in the same transaction.
5. The feed is updated and the post becomes available for interaction. Alternative Flows • A1 — Invalid or empty content: the system asks for a correction. • A2 — Limit exceeded: the system refuses temporarily. • A3 — Upload fails: the user can correct it or publish without the media, if allowed.

### Variant 1 — Edit or delete one's own post

Description: Edit or delete one's own post. Initiating actor: Authenticated user. Preconditions and authorization: The server validates author_id; editing requires content with at least 10 characters. Main Flow

1. Select one's own post.
2. Request editing or deletion.
3. Confirm the result. Postconditions: Query result presented or authorized change confirmed to the user, according to the requested operation. Alternative Flows • A1 — Insufficient session or permission: refuse access to the protected operation and state the condition, without applying the requested change. • A2 — Invalid data, unavailable resource or processing failure: report the result and allow correction or a new attempt; do not present success without confirmation. Traceability: Extension: post maintenance. Implementation reference: src/app/api/posts/[id]/route.ts.

Implementation: `src/services/post.service.ts`. Related technical scenarios: C17. Related rules: R29, R30.

## UC014 — Consult and interact with the community

Goal: Consult and interact with the community. Main actor: User.

### Main flow

Description: React to, vote on, answer, save or report a post. Type: Operation Initiating actor or calling case: Authenticated user Secondary actors: Author of the post Preconditions: Authenticated user; existing post. Postconditions: Interaction recorded and counters/notifications updated. Inputs: Post, action, reaction or answer. Outputs: New state of the interaction and a possible notification. Main Flow

1. The user selects a post in the feed.
2. The user chooses an allowed interaction and enters additional data when necessary.
3. Stacklyst validates target, session and duplicates.
4. The system records or toggles the interaction and updates counters.
5. The author receives a notification when the rule provides for it. Alternative Flows • A1 — Post removed: the system interrupts the action. • A2 — Duplicate action: the system keeps uniqueness or toggles the state. • A3 — Reported content: the system creates an item for moderation.

### Variant 1 — Consult and search the feed

Description: Consult and search the feed. Initiating actor: Authenticated user. Preconditions and authorization: Show only authorized content. Main Flow

1. Enter a filter or term.
2. Consult posts and open content of interest. Postconditions: Query result presented or authorized change confirmed to the user, according to the requested operation. Alternative Flows • A1 — Insufficient session or permission: refuse access to the protected operation and state the condition, without applying the requested change. • A2 — Invalid data, unavailable resource or processing failure: report the result and allow correction or a new attempt; do not present success without confirmation. Traceability: RF031. Implementation reference: src/app/feed; src/app/api/posts; src/app/api/search.

### Variant 2 — Consult bookmarks

Description: Consult bookmarks. Initiating actor: Authenticated user. Preconditions and authorization: The collection belongs to the authenticated user. Main Flow

1. Open bookmarks.
2. Select a post.
3. Remove the bookmark if desired. Postconditions: Query result presented or authorized change confirmed to the user, according to the requested operation. Alternative Flows • A1 — Insufficient session or permission: refuse access to the protected operation and state the condition, without applying the requested change. • A2 — Invalid data, unavailable resource or processing failure: report the result and allow correction or a new attempt; do not present success without confirmation. Traceability: RF032. Implementation reference: src/app/bookmarks/page.tsx; src/app/api/posts/[id]/bookmark.

### Variant 3 — Accept an answer to a post

Description: Accept an answer to a post. Initiating actor: Authenticated user. Preconditions and authorization: Only the author of the post; a transaction prevents a duplicate reward for the same acceptance. Main Flow

1. The author selects an answer.
2. Confirms the acceptance.
3. The system records the acceptance and the eligible reward. Postconditions: Query result presented or authorized change confirmed to the user, according to the requested operation. Alternative Flows • A1 — Insufficient session or permission: refuse access to the protected operation and state the condition, without applying the requested change. • A2 — Invalid data, unavailable resource or processing failure: report the result and allow correction or a new attempt; do not present success without confirmation. Traceability: Extension: accepted answer. Implementation reference: src/app/api/answers/[id]/accept/route.ts.

### Variant 4 — Answer the daily quiz

Description: Answer the daily quiz. Initiating actor: Authenticated user. Preconditions and authorization: Grading happens on the server; repetition does not duplicate the first reward. Main Flow

1. Consult the available quiz.
2. Select an answer.
3. Send it and analyze the result. Postconditions: Query result presented or authorized change confirmed to the user, according to the requested operation. Alternative Flows • A1 — Insufficient session or permission: refuse access to the protected operation and state the condition, without applying the requested change. • A2 — Invalid data, unavailable resource or processing failure: report the result and allow correction or a new attempt; do not present success without confirmation. Traceability: RF008, RF009, RF011. Implementation reference: src/app/api/quiz/daily; src/app/api/quiz/[id]/attempt.

### Variant 5 — Vote in a poll

Description: Vote in a poll. Main actor: User Preconditions: Accessible post and valid poll Postconditions: The vote belongs to the correct option and to the authorized voter Main flow

1. Open the poll
2. Choose an option
3. Validate the vote and the option's link
4. Persist and present the count Alternative flows: Post reactions are not poll votes; consult the route for changes/closing

### Variant 6 — Report a post

Description: Report a post. Main actor: User Preconditions: Post and reason accepted by the flow Postconditions: Report available to the authorized management Main flow

1. Identify the content
2. Send the report
3. Check contract and identity
4. Record it for administrative review Alternative flows: Reporting does not give the reporter the right to delete the post

Implementation: `src/app/api/posts/[id]/answer/route.ts`; `src/app/api/posts/[id]/poll/route.ts`; `src/app/api/posts/[id]/report/route.ts`; `src/app/bookmarks/page.tsx`; `src/services/daily-quiz.service.ts`; `src/services/post.service.ts`; `src/services/reaction.service.ts`. Related technical scenarios: C18, C19, C20, C21, C50, C52, C53. Related rules: R02, R07, R12, R14, R29, R31, R32, R33, R34, R89, R91, R92.

## UC015 — Manage events and challenges

Goal: Manage events and challenges. Main actor: User.

### Main flow

Description: Allow any authenticated user to create a community event with a description, period and participation requirements, becoming the organizer responsible for it. Type: Configuration Initiating actor or calling case: Authenticated user, in the context of event organizer. Secondary actors: None. Preconditions: Authenticated user and the event's required data filled in. Creating does not require the Administrator or Recruiter role. Postconditions: Event created in the UPCOMING state and linked to the account that created it. Inputs: Title, description, type, start and end dates, minimum level, optional capacity, XP reward and optional image. Outputs: Confirmation of creation and the event available in the listing with its state and requirements. Main Flow

1. The user opens Eventos (Events) and selects Criar evento (Create event).
2. The system checks whether there is a valid session and presents the form.
3. The user fills in the description, type, period and participation requirements.
4. The form checks the required data and the order of the dates; the server validates the data received for creation.
5. The system records the event with the user as its creator, sets the initial state UPCOMING and confirms the creation. Alternative Flows • A1 — Missing or expired session: the system asks the user to log in before completing the creation. • A2 — Required fields or invalid dates in the form: the system asks for a correction and keeps the data for a new attempt. • A3 — Failure when saving the event: the system reports the failure and does not present a confirmation of creation.

### Variant 1 — Consult events and challenges

Description: Consult events and challenges. Initiating actor: Authenticated user. Preconditions and authorization: The expected answers of the challenges are restricted to the authorized manager. Main Flow

1. Consult events.
2. Open details and challenges.
3. Analyze dates and conditions. Postconditions: Query result presented or authorized change confirmed to the user, according to the requested operation. Alternative Flows • A1 — Insufficient session or permission: refuse access to the protected operation and state the condition, without applying the requested change. • A2 — Invalid data, unavailable resource or processing failure: report the result and allow correction or a new attempt; do not present success without confirmation. Traceability: RF041, RF049. Implementation reference: src/app/events; src/app/api/events; src/app/api/events/[id]/challenges.

### Variant 2 — Delete an event under one's responsibility

Description: Delete an event under one's responsibility. Initiating actor: Creator of the event or authorized Administrator. Preconditions and authorization: Only the creator or an Administrator, according to the EventService rules. Main Flow

1. Select an event.
2. Request deletion.
3. Validate responsibility.
4. Confirm removal. Postconditions: Query result presented or authorized change confirmed to the user, according to the requested operation. Alternative Flows • A1 — Insufficient session or permission: refuse access to the protected operation and state the condition, without applying the requested change. • A2 — Invalid data, unavailable resource or processing failure: report the result and allow correction or a new attempt; do not present success without confirmation. Traceability: RF041. Implementation reference: src/app/api/events/[id]/route.ts; src/services/event.service.ts.

### Variant 3 — Manage event challenges

Description: Manage event challenges. Initiating actor: Creator of the event or authorized Administrator. Preconditions and authorization: Creator or Administrator; a finished event does not accept changes; private answers are not public. Main Flow

1. The creator defines a set of challenges.
2. Validates data.
3. Saves and consults the set. Postconditions: Query result presented or authorized change confirmed to the user, according to the requested operation. Alternative Flows • A1 — Insufficient session or permission: refuse access to the protected operation and state the condition, without applying the requested change. • A2 — Invalid data, unavailable resource or processing failure: report the result and allow correction or a new attempt; do not present success without confirmation. Traceability: Extension: event challenges. Implementation reference: src/app/api/events/[id]/challenges; src/services/event-challenge.service.ts.

Implementation: `src/services/event-challenge.service.ts`; `src/services/event.service.ts`. Related technical scenarios: C44, C46. Related rules: R83, R84, R85, R86, R87.

## UC016 — Evaluate an authorized duel

Goal: Evaluate an authorized duel. Main actor: Evaluator.

### Main flow

Description: Give a human verdict on duel solutions. Type: Analysis Initiating actor or calling case: Evaluator or Administrator. Secondary actors: None. Preconditions: Approved Evaluator or authenticated Administrator who did not take part in the duel; duel in the REVIEW_PENDING state, with solutions available for review. Postconditions: Verdict recorded and duel finished; the notification is requested. A notification failure does not undo the decision, according to RN022. Inputs: Scores from 0 to 1,000, mandatory winner, feedback with at least 5 characters, strengths and improvements. Outputs: Persisted verdict and result. Main Flow

1. The evaluator or administrator opens the queue of pending evaluations.
2. Stacklyst authorizes the role and presents the solutions.
3. The evaluator compares the code and the test results.
4. The evaluator enters scores and explanatory feedback.
5. The system validates, records the verdict, closes the duel and notifies. Alternative Flows • A1 — Missing role or an attempt to evaluate one's own duel: the system denies the evaluation. • A2 — Duel already closed: the system prevents a new conflicting decision. • A3 — Invalid feedback/score: the system asks for a correction.

Implementation: `src/services/evaluator.service.ts`. Related technical scenarios: C40. Related rules: R73, R74, R75.

## UC017 — Manage a company and its jobs

Goal: Manage a company and its jobs. Main actor: Recruiter.

### Main flow

Description: Create an opportunity linked to an authorized company. Type: Configuration Initiating actor or calling case: Recruiter; Administrator Secondary actors: None. Preconditions: Actor authenticated with the RECRUITER or ADMIN role and authorized access to the selected company. The requireCompanyAccess check validates the link and the permissions before the job is created. Postconditions: Open job with recruiting stages. Inputs: Company, title, description, level, technologies, work mode, contract and stages. Outputs: Published job or errors by field. Main Flow

1. The recruiter selects the company under their responsibility.
2. The actor enters the data of the job and its stages.
3. Stacklyst validates the recruiter or administrator role, the authorized access to the company and the required fields.
4. The system creates the job and the stages in order.
5. The opportunity is made available for consultation and applications. Alternative Flows • A1 — No authorized role or link: the server denies the operation. The jobs route checks the role and applies requireCompanyAccess to the selected company. • A2 — Invalid job: the system highlights fields and does not publish. • A3 — Salary omitted: the system applies the defined policy without inventing a value.

### Variant 1 — Consult jobs

Description: List and detail available opportunities. Type: Analysis Initiating actor or calling case: Authenticated user; Recruiter Secondary actors: None. Preconditions: Access to the module; registered jobs. Postconditions: List/detail shown without a mandatory change. Inputs: Search, technology, level, work mode and contract. Outputs: Filtered jobs, company, requirements and stages. Main Flow

1. The actor opens the job listing.
2. Stacklyst loads open jobs and filters.
3. The actor enters criteria or selects an opportunity.
4. The system applies filters and loads the allowed details.
5. The job, the company and the option to apply are presented. Alternative Flows • A1 — No jobs: the system shows an empty state. • A2 — Closed job: the system shows the status and disables applications. • A3 — Invalid filter: the system asks for a correction.

### Variant 2 — Register a company

Description: Create a company profile linked to an authorized person in charge. Type: Configuration Initiating actor or calling case: Authenticated user Secondary actors: None. Preconditions: Authenticated user; company data available to fill in and validate. Postconditions: Company created and linked to the person in charge; a USER account becomes RECRUITER. Creating events is already allowed to any authenticated user. Inputs: Name, slug, description, location, website and optional images. Outputs: Company registration. Main Flow

1. The user opens the company registration and enters the requested data.
2. Stacklyst validates the session, the required fields and the applicable uniqueness.
3. The system creates the company and links the user as its owner.
4. The system assigns the RECRUITER role to a USER account, preserving other existing roles.
5. Stacklyst confirms the registration and presents the company to the person in charge. Alternative Flows • A1 — No permission: the system denies the registration. • A2 — Conflicting slug/name: the system asks for a change. • A3 — Official verification: not available; the company remains with is_verified=false.

Implementation: `src/services/job.service.ts`. Related technical scenarios: C41. Related rules: R04, R79.

## UC019 — Manage users and resources

Goal: Manage users and resources. Main actor: Administrator.

### Main flow

Description: Search users and change authorized roles. Type: Configuration Initiating actor or calling case: Administrator Secondary actors: None. Preconditions: Authenticated administrator. Postconditions: Role updated or operation refused; the service records a log of the change. Inputs: Search, pagination, user and new role. Outputs: List of users or updated record. Main Flow

1. The administrator opens the user panel.
2. Stacklyst validates the administrative session and lists the records.
3. The administrator searches for and selects the user.
4. The administrator chooses the new role and confirms.
5. The system validates the transition, updates and records the action. Alternative Flows • A1 — No permission: the system denies access. • A2 — Invalid role: the system does not change the user. • A3 — Change that would remove the last administrator: refuse the operation.

### Variant 1 — Handle reports

Description: Review a report and apply an allowed moderation action. Type: Analysis Initiating actor or calling case: Administrator Secondary actors: Reporting user; Author of the content Preconditions: Authenticated administrator; registered report. Postconditions: Report handled and action recorded. Inputs: Report, content, context, decision and justification. Outputs: Moderation result and a possible notification. Main Flow

1. The administrator opens the report queue.
2. Stacklyst presents the report, the content and the minimum data necessary.
3. The administrator reviews the reason and the context.
4. The administrator selects an allowed decision and records a justification.
5. Apply the supported operation and update the report's record; there is no universal audit trail. Alternative Flows • A1 — Unfounded report: the system closes it without removing content. • A2 — Content already removed: the system records the state found. • A3 — Additional sanction or appeal: outside the current flow; record the request for administrative handling.

### Variant 2 — Approve or reject an evaluator application

Description: Approve or reject an application. Type: Configuration Initiating actor or calling case: Administrator Secondary actors: Candidate Preconditions: Authenticated administrator; pending application. Postconditions: Decision recorded; approval assigns the role. Inputs: Application and decision. Outputs: Status. Main Flow

1. The administrator selects a pending application.
2. The administrator reviews the eligibility criteria and the candidate's information.
3. The administrator enters the approval or rejection.
4. Stacklyst validates the authorization and the state of the application, records the decision and assigns the evaluator role when it is approved. Alternative Flows • A1 — Application already decided: report the state. • A2 — No ADMIN role: deny.

### Variant 3 — Consult administrative metrics

Description: Consult administrative metrics. Initiating actor: Administrator. Preconditions and authorization: Requires an Administrator; indicators are not equivalent to proof of security or acceptance. Main Flow

1. Open the panel.
2. Request metrics.
3. Analyze consolidated indicators. Postconditions: Query result presented or authorized change confirmed to the user, according to the requested operation. Alternative Flows • A1 — Insufficient session or permission: refuse access to the protected operation and state the condition, without applying the requested change. • A2 — Invalid data, unavailable resource or processing failure: report the result and allow correction or a new attempt; do not present success without confirmation. Traceability: Extension: administrative indicators. Implementation reference: src/app/api/admin/metrics/route.ts; src/services/admin.service.ts.

### Variant 4 — Import editorial profiles and threads

Description: Import editorial profiles and threads. Main actor: Authorized operator Preconditions: Local credentials and reserved names without conflict Postconditions: Collection updated without duplicating or deleting the community Main flow

1. Consult the plan
2. Provision only the missing identities
3. Apply the collection in a transaction with stable IDs
4. Check quantities and visibility Alternative flows: A collision with a regular account stops it; the destructive seed is another command

Implementation: `prisma/demo-community/publish.ts`; `src/services/admin.service.ts`; `src/services/evaluator.service.ts`. Related technical scenarios: C39, C47, C49. Related rules: R02, R03, R72, R75, R88.

## UC021 — Follow notifications

Goal: Follow notifications. Main actor: User.

### Main flow

Description: Consult notifications addressed to one's own account and mark them as read. Type: Analysis Initiating actor or calling case: Authenticated user, including Evaluator, Administrator and Recruiter. Secondary actors: None. Preconditions: Authenticated actor. Postconditions: Notifications shown; read state updated only when requested. Inputs: Cursor, limit and read action. Outputs: List, next cursor and unread count. Main Flow

1. The actor opens the notification center.
2. Stacklyst identifies the user of the session.
3. The system fetches only the recipient's notifications, with pagination.
4. The actor opens items or asks to mark them as read.
5. Stacklyst updates the read state and the unread count. Alternative Flows • A1 — Connection unavailable: the system preserves the state and allows a new attempt. • A2 — Notification removed: the system ignores the item without accessing a resource that does not exist. • A3 — Outside the web application: the user has to open the notification center in the browser.

### Variant 1 — Mark notifications as read

Description: Mark notifications as read. Initiating actor: Authenticated user. Preconditions and authorization: The operation affects only the authenticated user's notifications. Main Flow

1. Open notifications.
2. Request the marking.
3. Update the read state. Postconditions: Query result presented or authorized change confirmed to the user, according to the requested operation. Alternative Flows • A1 — Insufficient session or permission: refuse access to the protected operation and state the condition, without applying the requested change. • A2 — Invalid data, unavailable resource or processing failure: report the result and allow correction or a new attempt; do not present success without confirmation. Traceability: RF046. Implementation reference: src/app/api/notifications/route.ts.

Implementation: `src/services/notification.service.ts`. Related technical scenarios: C26. Related rules: R35, R38.

## UC022 — Apply for a job

Goal: Apply for a job. Main actor: User.

### Main flow

Description: Record a user's application for an open job. Type: Operation Initiating actor or calling case: Authenticated user Secondary actors: Recruiter Preconditions: Authenticated user and identified job. Whether the job is open and there is no earlier application is checked during the flow. Postconditions: Application created, linked to the user, the open job and the initial stage of the process. Inputs: Job identifier and session. Outputs: Confirmation and status of the application. Main Flow

1. The user consults the details of an open job.
2. The user selects the option to apply.
3. Stacklyst checks the session, the status of the job and duplicates.
4. The system creates the application linked to the user, the job and the initial stage of the selection process.
5. Stacklyst confirms and starts showing the status in the process. Alternative Flows • A1 — Closed job: the system refuses the application. • A2 — Duplicate application: the system reports the existing record. • A3 — Incomplete profile: allow the application with the job's required data and point out the missing public fields.

Implementation: `src/services/job.service.ts`. Related technical scenarios: C42. Related rules: R76, R77, R78.

## UC023 — Take part in an event

Goal: Take part in an event. Main actor: User.

### Main flow

Description: Register the user for an eligible event, cancel their own participation and consult the state of the registration. Type: Operation Initiating actor or calling case: Authenticated user Secondary actors: None. Preconditions: Authenticated user and identified event. Closing, capacity, level and previous participation are checked during the flow. Postconditions: Participation recorded only once when registering, or the participation link removed when cancelling. Inputs: Event identifier, session and the action to register or cancel. Outputs: Confirmation, rules and state of the registration. Main Flow

1. The user opens the listing and selects an event.
2. Stacklyst presents the period, level and capacity.
3. The user asks to take part.
4. The system checks that the event is not closed, checks level and capacity and keeps participation unique.
5. Stacklyst records the participant through the POST operation and confirms the registration. Alternative Flows • A1 — Insufficient level: the system states the requirement. • A2 — Full or closed event: the system refuses the registration. • A3 — Registration already recorded: the system does not create a duplicate; it presents the existing participation when the event is still eligible. • A4 — Cancel participation: before the event closes, the user asks to withdraw their own registration; the DELETE operation removes the link and updates the state shown.

Implementation: `src/services/event.service.ts`. Related technical scenarios: C45. Related rules: R81, R82, R83, R84.

## UC024 — Request accreditation as an evaluator

Goal: Request accreditation as an evaluator. Main actor: User.

### Main flow

Description: Check eligibility and send an application for the evaluator role. Type: Operation Initiating actor or calling case: Authenticated user Secondary actors: Administrator Preconditions: Authenticated user. Eligibility, current role and the existence of a pending application are checked during the flow. Postconditions: Pending application created or ineligibility reported. Inputs: Motivation and technologies mastered. Outputs: Eligibility and status of the application. Main Flow

1. The user opens the evaluator application area.
2. Stacklyst calculates complete trails and XP.
3. If eligible, the user enters a motivation and technologies.
4. The system validates and records the pending application.
5. The administrator can now see the application and decide. Alternative Flows • A1 — Criterion not met: the system shows the current requirements. • A2 — Application already pending: the system does not duplicate it. • A3 — User is already an evaluator/administrator: the system reports the existing role.

Implementation: `src/services/evaluator.service.ts`. Related technical scenarios: C39. Related rules: R03, R72, R75.

## UC026 — Manage applications

Goal: Manage applications. Main actor: Recruiter.

### Main flow

Description: Update the stage of an authorized application and automatically request the notification to the associated candidate. Type: Configuration Initiating actor: Recruiter in charge or authorized Administrator. Secondary actors: Candidate Preconditions: Authenticated and authorized actor; existing application, linked to a job of the company under their responsibility; destination stage that belongs to the job's process. Postconditions: Stage persisted and automatic notification requested only for the candidate associated with the application. A notification failure does not undo the update. Inputs: Application and stage. Outputs: New state. Main Flow

1. The recruiter selects the application and enters the desired stage.
2. Stacklyst checks access to the company and the application's link with the job under the actor's responsibility.
3. The system validates the destination stage and the data entered.
4. The system saves the change, confirms the result and requests the JOB_APPLICATION_UPDATE notification for the user associated with the application, as an internal behavior of UC026. Alternative Flows • A1 — No link or invalid stage: refuse. • A2 — Notification fails: record the error; the stage stays saved.

### Variant 1 — Consult the applications for a job

Description: Consult the applications for a job under one's management, after validating the authorized role and the responsibility for the company. Initiating actor: Recruiter in charge or authorized Administrator. Preconditions and authorization: Recruiter in charge or authenticated Administrator. The route requires an authorized role and JobService validates the responsibility for the job's company. Main Flow

1. Select a job under one's management.
2. List applications.
3. Review the authorized information. Postconditions: Query result presented or authorized change confirmed to the user, according to the requested operation. Alternative Flows • A1 — Insufficient session or permission: refuse access to the protected operation and state the condition, without applying the requested change. • A2 — Invalid data, unavailable resource or processing failure: report the result and allow correction or a new attempt; do not present success without confirmation. Traceability: RF035, RF038, RF048. Implementation reference: src/app/api/jobs/[id]/applications; src/services/job.service.ts.

Implementation: `src/services/job.service.ts`. Related technical scenarios: C41, C43. Related rules: R04, R79, R80.

## UC028 — Grade an answer

Goal: Grade an answer. Main actor: User.

### Main flow

Description: Grade the answer according to the content and the canonical criteria of the activity. Comparing conceptual answers is complete by itself. The extension point grade code is reached when the type requires running a program. Type: Analysis; behavior reused by UC006. Initiating actor or calling case: UC006 Solve an exercise Secondary actors: Code executor, through UC029 in programming activities. Preconditions: Valid answer and authorized access. Postconditions: Grading result and feedback returned, or a technical failure reported without approval. The calling case is responsible for the write. Inputs: Answer and canonical activity. Outputs: Grading and feedback. Main Flow

1. Stacklyst identifies the type of the activity and the applicable grading criteria.
2. For conceptual answers, it compares the choice, blanks, order, pairs, blocks or command with the canonical content.
3. For programming activities, at the point grade code, it runs UC029 and uses the test results to determine whether the answer is right or wrong. A technical failure is not equivalent to a correct answer.
4. Stacklyst returns the grading and the feedback to UC006, without granting XP directly. Alternative Flows • A1 — Missing grading configuration: do not approve. • A2 — Executor unavailable: return a controlled failure. No screen of its own: behavior reused by the calling case; the result is presented in the editor or in the activity's feedback.

Implementation: `src/lib/learning/assessment.ts`. Related technical scenarios: C07. Related rules: R12, R13, R17.

## UC029 — Run code and tests

Goal: Run code and tests. Main actor: User.

### Main flow

Description: Run code in an isolated environment, using the internal sandbox or an external provider depending on the language, with tests defined on the server. Type: Analysis; behavior reused by UC010 and UC028. Initiating actor or calling case: UC010, by inclusion; UC028, by the extension at the point grade code. Secondary actors: Code executor Preconditions: Supported code and language; test contract loaded. Postconditions: Output and run result returned. Inputs: Code, language and applicable tests. Outputs: Output, errors and run time. Main Flow

1. Prepare the code and the tests.
2. Select the executor supported by the language. JavaScript/TypeScript can use the internal QuickJS; other languages use the configured provider.
3. Handle output, compilation or the time limit.
4. Return results without exposing hidden tests. Alternative Flows • A1 — Provider unavailable: fail without confirming a correct answer. • A2 — Invalid code: return a compilation or runtime error. No screen of its own: behavior reused by the calling case; the result is presented in the editor or in the activity's feedback.

Implementation: `src/app/api/lessons/[lessonId]/attempt/route.ts`; `src/lib/duels/judge.ts`; `src/lib/exercises/repository.ts`. Related technical scenarios: C08, C10, C37. Related rules: R12, R13, R16, R17, R63, R64.

## UC038 — Exchange private messages

Goal: Exchange private messages. Main actor: User.

### Main flow

Description: Consult conversations and messages. Initiating actor: Authenticated user. Preconditions and authorization: The history involves the authenticated user as sender or recipient. Main Flow

1. Open conversations.
2. Select the other person.
3. Consult the allowed history. Postconditions: Query result presented or authorized change confirmed to the user, according to the requested operation. Alternative Flows • A1 — Insufficient session or permission: refuse access to the protected operation and state the condition, without applying the requested change. • A2 — Invalid data, unavailable resource or processing failure: report the result and allow correction or a new attempt; do not present success without confirmation. Traceability: Extension: messages. Implementation reference: src/app/messages/page.tsx; src/app/api/messages/chats; src/app/api/messages.

### Variant 1 — Send a private message

Description: Send a private message. Initiating actor: Authenticated user. Preconditions and authorization: Valid session and recipient informed; sending is subject to a rate limit. Main Flow

1. Select the other person.
2. Write text or attach an image.
3. Send it and consult the response. Postconditions: Query result presented or authorized change confirmed to the user, according to the requested operation. Alternative Flows • A1 — Insufficient session or permission: refuse access to the protected operation and state the condition, without applying the requested change. • A2 — Invalid data, unavailable resource or processing failure: report the result and allow correction or a new attempt; do not present success without confirmation. Traceability: Extension: messages. Implementation reference: src/app/messages/page.tsx; src/app/api/messages/route.ts.

### Variant 2 — Edit or delete one's own message

Description: Edit or delete one's own message. Initiating actor: Authenticated user. Preconditions and authorization: Only the sender; editing does not accept empty text. Main Flow

1. Select a sent message.
2. Edit the content or delete it.
3. Update the conversation. Postconditions: Query result presented or authorized change confirmed to the user, according to the requested operation. Alternative Flows • A1 — Insufficient session or permission: refuse access to the protected operation and state the condition, without applying the requested change. • A2 — Invalid data, unavailable resource or processing failure: report the result and allow correction or a new attempt; do not present success without confirmation. Traceability: Extension: messages. Implementation reference: src/app/api/messages/[id]/route.ts.

### Variant 3 — React to a message

Description: React to a message. Initiating actor: Authenticated user. Preconditions and authorization: Only the sender or the recipient of the message. Main Flow

1. Select a message.
2. Choose an emoji.
3. Add or remove a reaction. Postconditions: Query result presented or authorized change confirmed to the user, according to the requested operation. Alternative Flows • A1 — Insufficient session or permission: refuse access to the protected operation and state the condition, without applying the requested change. • A2 — Invalid data, unavailable resource or processing failure: report the result and allow correction or a new attempt; do not present success without confirmation. Traceability: Extension: messages. Implementation reference: src/app/api/messages/[id]/react/route.ts.

Implementation: `src/app/api/messages/route.ts`. Related technical scenarios: C27. Related rules: R06, R36, R37, R38.

## Consolidation and reduction of the catalog

| Case kept                                       | Operations brought together as flows and variants                                                                                                                    |
| ----------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| UC001 — Register an account                     | Register an account                                                                                                                                                  |
| UC002 — Log in                                  | Log in; End the session; Confirm and recover access                                                                                                                  |
| UC003 — Manage profile and preferences          | Edit profile; Consult a public profile; Follow or unfollow a user; Configure personal preferences; Personalize the avatar; Block an account; Send a compatible image |
| UC004 — Consult and select a trail              | Select a trail; Consult the availability of knowledge                                                                                                                |
| UC005 — Study a lesson                          | Study a lesson; Claim a special step of the trail                                                                                                                    |
| UC006 — Solve an exercise                       | Solve an exercise; Test code before submitting                                                                                                                       |
| UC007 — Consult progress and recognition        | Consult progress; Consult the XP ranking; Consult and issue an eligible credential; Verify a public credential; Generate a credential PDF                            |
| UC008 — Fight a programming duel                | Create an open duel; Join a duel; Consult a duel result; Delete an eligible duel                                                                                     |
| UC010 — Submit a duel solution                  | Submit a duel solution                                                                                                                                               |
| UC012 — Consult exercise help                   | Consult exercise help                                                                                                                                                |
| UC013 — Manage one's own post                   | Create a post; Edit or delete one's own post                                                                                                                         |
| UC014 — Consult and interact with the community | Interact with a post; Consult and search the feed; Consult bookmarks; Accept an answer to a post; Answer the daily quiz; Vote in a poll; Report a post               |
| UC015 — Manage events and challenges            | Create an event; Consult events and challenges; Delete an event under one's responsibility; Manage event challenges                                                  |
| UC016 — Evaluate an authorized duel             | Evaluate a technical tie                                                                                                                                             |
| UC017 — Manage a company and its jobs           | Publish a job; Consult jobs; Register a company                                                                                                                      |
| UC019 — Manage users and resources              | Manage user permissions; Handle reports; Approve or reject an evaluator application; Consult administrative metrics; Import editorial profiles and threads           |
| UC021 — Follow notifications                    | Consult notifications; Mark notifications as read                                                                                                                    |
| UC022 — Apply for a job                         | Apply for a job                                                                                                                                                      |
| UC023 — Take part in an event                   | Register for or cancel participation in an event                                                                                                                     |
| UC024 — Request accreditation as an evaluator   | Apply to be an evaluator                                                                                                                                             |
| UC026 — Manage applications                     | Update the stage of an application; Consult the applications for a job                                                                                               |
| UC028 — Grade an answer                         | Grade an answer                                                                                                                                                      |
| UC029 — Run code and tests                      | Run code and tests                                                                                                                                                   |
| UC038 — Exchange private messages               | Consult conversations and messages; Send a private message; Edit or delete one's own message; React to a message                                                     |

## Equivalence with the implementation scenarios

| Technical scenario | Related academic cases |
| ------------------ | ---------------------- |
| C01                | UC001                  |
| C02                | UC002                  |
| C03                | UC002                  |
| C04                | UC004                  |
| C05                | UC004                  |
| C06                | UC005                  |
| C07                | UC006, UC028           |
| C08                | UC006, UC029           |
| C09                | UC006                  |
| C10                | UC006, UC029           |
| C11                | UC006                  |
| C12                | UC012                  |
| C13                | UC005                  |
| C14                | UC007                  |
| C15                | UC007                  |
| C16                | UC007                  |
| C17                | UC013                  |
| C18                | UC014                  |
| C19                | UC014                  |
| C20                | UC014                  |
| C21                | UC014                  |
| C22                | UC003                  |
| C23                | UC003                  |
| C24                | UC003                  |
| C25                | UC007                  |
| C26                | UC021                  |
| C27                | UC038                  |
| C28                | UC003                  |
| C29                |                        |
| C30                |                        |
| C31                |                        |
| C32                |                        |
| C33                |                        |
| C34                |                        |
| C35                |                        |
| C36                | UC008                  |
| C37                | UC006, UC010, UC029    |
| C38                | UC008                  |
| C39                | UC019, UC024           |
| C40                | UC016                  |
| C41                | UC017, UC026           |
| C42                | UC022                  |
| C43                | UC026                  |
| C44                | UC015                  |
| C45                | UC023                  |
| C46                | UC015                  |
| C47                | UC019                  |
| C48                |                        |
| C49                | UC019                  |
| C50                | UC014                  |
| C52                | UC014                  |
| C53                | UC014                  |
| C54                | UC003                  |
