# V0 Application Flow Specification

## Purpose and authority

Provide a mobile-first Roman Catholic Examination of Conscience that welcomes visitors, prepares them spiritually, lets them explore curated examinations and mark questions for reflection, and concludes with prayer and encouragement. The experience must not assess culpability, imply absolution, score spiritual progress, or replace sacramental Confession or a confessor.

This is the governing behavioral contract. The design system governs styling; the HTML prototype illustrates visual and navigation intent, not production content or behavior where it conflicts with this specification. Use the repositories' glossaries, architecture and conventions. The API calls an audience a **State of life**; this specification uses that term.

## Journey

Home → State-of-life selection → Spiritual preparation → Examination overview → Section overview (for a sectioned examination) → Questions → Examination overview or Personal summary → Spiritual conclusion → Return Home. Visitors may review the summary from the overview, section overview or questions, switch examinations without repeating preparation, and conclude without visiting every section or marking a question.

### Home and state of life

- Home has one primary action, **Begin Examination**, which opens state-of-life selection directly. No account is required.
- On one screen, select a category, progressively reveal its states of life, select one, and explicitly Continue. Changing category clears an incompatible selection. Do not collect characteristics that do not affect available content. Selecting multiple states of life is deferred.
- Fetch categories and states from Maria API. A failed request has a recoverable error and Retry; a successful empty result is distinct from failure. Known seed categories include lay state, clerical state and consecrated life; actual options come from the API.
- The overview offers **Change state of life**, which starts a fresh session. If marks would be lost, ask for confirmation; cancel preserves the current session.

### Spiritual preparation

Every new session includes preparation before the overview. Show the prototype's example opening prayer immediately, concise recollection and guidance, and explain the bookmark. Continue at the visitor's pace without a timer or declaration of prayer. The prototype example and placeholder text may ship until exact prayers and narrative wording are approved. Do not infer final wording from the prototype.

### Examination catalog and overview

Maria API owns the catalog, ordering and state-of-life eligibility. The client requests the catalog for the chosen state of life; targeted requests are permitted. Each entry provides a title, resource type and path to an existing API resource. Use stable identifiers from the existing resources, qualified by resource family and parent context where necessary so records from different families cannot be confused.

The API defines these **separate examinations** in code, in this order:

1. Ten Commandments.
2. Church precepts.
3. Order of Penance.
4. Catholic Social Teaching.
5. The applicable state-of-life examination, if available.

Always list the four general examinations, including when their resources have no questions. The API adds the applicable state-of-life examination when its existing database record is present, using its stored title. Married and single examinations exist in seed data; additional state-of-life examinations may be added through curated data. Omit an absent state-of-life examination without error. A failed catalog request is a recoverable error, with Retry. Always show the overview, even for one examination. If a successful empty catalog is received, show a neutral state with Change state of life and Return Home. Display API order and each examination's title. Identify previously opened examinations as visited, not completed.

Selecting any examination is optional and independent of visiting another. The overview gives access to Review Reflections and Change state of life. Changes to the catalog during an active session are outside the scenarios for this phase.

### Content and navigation

When an examination is selected, the client uses its resource type and path to load all its sections and questions through the existing API endpoints. The client constructs the necessary nested requests; the catalog does not list every section or question endpoint. A new resource type may require new client loading code. Do not add a duplicate common-content endpoint. Reuse existing curated records, wording and ordering; retain source organization and do not rewrite, infer relationships, or deduplicate similar questions across examinations. The Order of Penance's introductory questions are the first selectable group in its section overview, before the Gospel sayings.

A sectioned examination opens its section overview, including on revisits. Visitors may open any section; identify visited sections as navigation history only. A sectionless examination opens its questions directly. A successful empty examination or section shows a neutral empty state and retains navigation and summary access; it is not a retrieval failure.

Show all questions in the current section together, with the examination and section identified. Provide compact direct section navigation, access to the full section overview, and Previous and Next where applicable. At an examination's end, the primary action returns to the examination overview; Review Reflections remains available. No percentage, completion score, reward, streak, or running mark count.

A failed examination-content request blocks entry to that examination, offers Retry and a return to the overview, and preserves existing marks. Successfully loaded examinations remain usable for the session after connectivity is lost or examinations are switched. Navigation and marking within loaded content and summary review need no further content requests. Do not load unopened examinations merely to show the summary. Full offline installation is out of scope.

### Marks and personal summary

Each question has an independent accessible **Mark for reflection** bookmark. Marking is optional, immediate, reversible and a reminder rather than a Yes/No response or admission. Communicate state through the bookmark and accessible state, without changing question typography or primary color. Never judge or react to a mark. Preserve marks across navigation and examination switches, with no duplicate marks.

The personal summary groups all marked questions by original examination and section, preserving their wording. Allow removal and keep the workspace synchronized. An empty summary is neutral and permits conclusion. Opening the summary does not end the session; return to the preceding overview, examination or section and restore the reading position where practical. No free-text notes, spiritual metrics or mandatory completion.

Export is deferred: no export control in the initial journey. Format, content and sharing behavior need a separate specification.

### Spiritual conclusion and session lifecycle

**Conclude Examination** opens a contemplative conclusion, even with no marks or unvisited sections. The prototype's Act of Contrition placeholder may ship until its wording is approved. Include encouragement toward conversion, amendment of life, trust in God's mercy and sacramental Confession when appropriate; no timer or prayer verification. Visitors can return to reflections or explicitly Return Home, which ends the session.

Ordinary in-session navigation preserves marks and selections. Confirm in-app abandonment or replacement when marks would be discarded; cancellation preserves the session and confirmation discards it. Browser refresh starts everything over. Session-dependent destinations without an active session return home, and browser history must not restore a discarded session. Respect ordinary Back and Forward navigation.

Special privacy requirements are deferred for this phase, including memory-only personal state and restrictions on selection or marks in requests, storage, URLs, logs and telemetry. This deferral does not itself require persistence or transmission of personal information. Avoid accounts, personal profiles, examination histories and cross-device synchronization in this scope.

### Teaching and attribution

Contextual teaching is deferred until curated question-to-teaching relationships are available; show no teaching controls in the meantime. Source attribution is deferred for now. Do not invent theological explanations. Exact prayer and narrative wording, detailed export and additional content curation require separate decisions.

### Design and accessibility

Follow the design-system specification and established Mantine theme and CSS Modules conventions. Preserve the contemplative home, preparation and conclusion and a practical readable workspace. Support mobile and desktop parity, semantic headings and controls, accessible names and state, keyboard operation, visible focus, touch targets, contrast, light and dark schemes, reduced motion and no unintended horizontal overflow. Do not rely on color alone to communicate state.

## Verification

Test observable behavior at appropriate unit, integration and real-browser levels, following each repository's testing standards. Cover:

- Home entry; progressive single state-of-life selection; correction, validation and retry; preparation with the example prayer and bookmark guidance.
- API catalog order and eligibility; four general entries present even when empty; absent state-of-life examination omitted; empty and failed catalog responses distinguished; the overview always shown, including a single choice.
- Separate examinations and preserved content, stable identities, the Order of Penance opening group, sectioned and sectionless content, empty examination and section states, free navigation and visited indicators.
- On-demand complete examination loading through existing endpoints; content error, Retry and return; navigation of already loaded content after connectivity loss without further content requests.
- Accessible reversible marking across multiple examinations, a grouped and revisable summary, neutral empty summary, restoration of prior context and no completion requirement.
- Conclusion and return to reflections; ending, abandonment and state-of-life replacement; confirmation/cancellation with marks; refresh resets the session and discarded history is not restored.
- Mobile and desktop journeys, keyboard and assistive technology, light and dark themes, reduced motion, readable contrast and no horizontal overflow.

## Out of scope and handoff

Accounts, profiles, histories, cross-device synchronization, multiple state-of-life selections, automated theological inference, AI-generated questions or teaching, runtime deduplication, Yes/No answers, notes, spiritual assessment or gamification, prayer library, export implementation, attribution and contextual teaching, full offline installation, and unrelated restructuring are out of scope. Final prayer and narrative wording remain undecided; prototype examples are temporarily permitted.

Issues #11 and #12 document completed prior work. Their universal-examination assumptions are superseded by this contract; preserve reusable implementation and deliver the revised catalog and navigation through subsequent work. Before implementation, inspect the affected repository, existing API and tests; use the design system and the current specification rather than prototype fixtures.
