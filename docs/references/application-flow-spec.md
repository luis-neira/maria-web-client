# V0 Application Flow Specification

## Problem Statement

As a person seeking to examine my conscience in the light of the Catholic faith, I want an experience that guides me through a meaningful examination appropriate to my state in life.

Existing examinations of conscience often consist of static collections of questions. Although these resources are valuable, they can be overwhelming, difficult to navigate, insufficiently tailored to my circumstances, or difficult to understand without additional knowledge of Catholic moral teaching.

I want to reflect privately, understand the moral teachings relevant to my examination, and identify matters I wish to remember without feeling as though I am completing a survey or being spiritually evaluated by an application.

I also want the experience to be convenient enough for regular use while preserving the seriousness, beauty and spiritual purpose of an Examination of Conscience.

## Solution

Provide a mobile-first, guided Catholic Examination of Conscience that accompanies the visitor from an initial invitation through spiritual preparation, personal reflection and a meaningful spiritual conclusion.

The application determines the visitor's applicable audience and makes available a universal examination alongside an audience-specific examination when one exists.

The visitor explores these examinations at their own pace, reflects privately upon curated questions, discovers relevant Catholic moral teachings and marks questions they wish to remember.

Marked questions are collected into a personal summary that the visitor can review, revise and optionally export as a private reference.

The experience concludes with prayer, encouragement toward conversion and an invitation to trust in God's mercy.

The application remains stateless. It does not maintain personal profiles, examination histories or records of the visitor's reflections.

The experience follows the established Contemporary Sacred Minimalism design philosophy, combining contemplative presentation with practical, accessible navigation.

## User Stories

### Application identity and purpose

1. As a Catholic, I want an application dedicated exclusively to the Examination of Conscience, so that I can undertake this spiritual exercise without unrelated distractions.
2. As a practicing Catholic, I want to prepare for sacramental Confession, so that I can approach the sacrament thoughtfully.
3. As a Catholic undertaking regular self-examination, I want to reflect upon my moral and spiritual life, so that I can identify opportunities for conversion and growth.
4. As a Catholic returning to the practice of my faith, I want clear guidance, so that unfamiliarity does not prevent me from examining my conscience.
5. As a person learning about Catholicism, I want access to relevant Catholic moral teachings, so that I can understand the principles underlying the examination.
6. As a visitor, I want the application to remain faithful to Catholic teaching, so that I can trust its spiritual direction.
7. As a visitor, I want the experience to encourage hope and conversion, so that reflection does not become an exercise in discouragement.
8. As a visitor, I want the application to avoid claiming to replace sacramental Confession or the guidance of a confessor, so that its spiritual role remains clear.

### Arrival

9. As a visitor, I want to be welcomed by a contemplative home page, so that I can enter the experience with an appropriate disposition.
10. As a visitor, I want a single primary action labeled "Begin Examination," so that I immediately understand how to proceed.
11. As a visitor, I want to begin without creating an account, so that I can undertake the examination privately.
12. As a returning visitor, I want to begin a new examination immediately, so that previous visits do not complicate the experience.
13. As a visitor, I want selecting Begin Examination to take me directly to audience selection, so that I do not encounter redundant introductory screens.

### Audience determination

14. As a visitor, I want the examination to consider my state in life, so that its questions are relevant to my responsibilities.
15. As a visitor, I want to understand why my audience is being determined, so that the process feels meaningful rather than administrative.
16. As a visitor, I want to select my audience category, so that I can discover the applicable audiences.
17. As a layperson, I want to select the audience that describes my state in life, so that I receive the appropriate examination.
18. As a member of the clerical state, I want to select my applicable audience, so that I can undertake an examination appropriate to my circumstances.
19. As a person in consecrated life, I want to select my applicable audience, so that my state in life is represented.
20. As a visitor, I want available audiences to be progressively revealed after selecting an audience category, so that I am not overwhelmed by irrelevant choices.
21. As a visitor, I want audience determination to occur on one screen, so that the preparation remains convenient.
22. As a visitor, I want to change my audience category before continuing, so that I can correct a mistaken selection.
23. As a visitor, I want to change my selected audience before continuing, so that I can ensure the selection is accurate.
24. As a visitor, I want incompatible audience selections to be cleared when I change categories, so that my choices remain consistent.
25. As a visitor, I want to answer only questions that affect my examination, so that unnecessary personal information is not collected.
26. As a visitor, I want the audience selection process to be brief, so that I can devote my attention to the examination itself.
27. As a visitor, I want to explicitly confirm my selection by continuing, so that I can review my choices before proceeding.
28. As a visitor, I want to proceed without a separate confirmation screen, so that the experience remains efficient.
29. As a visitor whose audience does not yet have a specific examination, I want to receive the universal examination, so that I am not excluded.
30. As a visitor, I want my audience selection to remain temporary, so that the application does not create a lasting personal profile.

### Examination selection and assembly

31. As a visitor, I want access to the universal examination, so that I can reflect upon moral obligations applicable to everyone.
32. As a married person, I want access to the examination for married persons, so that I can reflect upon the responsibilities of married life.
33. As a single person, I want access to the examination for single persons, so that I can reflect upon responsibilities appropriate to my state in life.
34. As a visitor, I want the available examinations to be determined by curated resources, so that personalization remains grounded in authentic content.
35. As a visitor, I want each examination to preserve its identity and organization, so that its original structure remains meaningful.
36. As a visitor, I want universal and audience-specific examinations to remain distinct, so that I can recognize their respective purposes.
37. As a visitor, I want all applicable curated questions to remain available, so that the application does not arbitrarily omit relevant matters.
38. As a visitor, I want examination questions to preserve their curated wording, so that personalization does not alter their theological substance.
39. As a visitor, I want examination assembly to occur without a dedicated generation screen, so that I encounter no unnecessary interruption.

### Spiritual preparation

40. As a visitor, I want an opportunity to recollect myself before examining my conscience, so that I approach the exercise with the proper disposition.
41. As a visitor, I want to encounter a traditional Catholic opening prayer, so that I can ask God for assistance.
42. As a visitor, I want the opening prayer to be immediately visible, so that I do not need to perform additional interactions to access it.
43. As a visitor, I want one curated opening prayer, so that preparation does not become a prayer-selection exercise.
44. As a first-time visitor, I want concise guidance explaining how to undertake the examination, so that I understand how to proceed.
45. As a visitor, I want to understand the purpose of marking questions, so that I can use the personal reflection feature appropriately.
46. As a visitor, I want the bookmark symbol introduced during preparation, so that I recognize it during the examination.
47. As a visitor, I want to prepare at my own pace, so that the application does not impose artificial spiritual requirements.
48. As a visitor, I want to proceed without declaring that I have prayed, so that my prayer remains private.
49. As a returning visitor, I want each examination to begin with spiritual preparation, so that every examination has an intentional beginning.

### Examination overview

50. As a visitor with multiple available examinations, I want to see them on a dedicated overview, so that I understand the journey ahead.
51. As a visitor, I want each available examination to display its own title, so that I can distinguish its purpose.
52. As a visitor, I want the universal examination presented first, so that the application provides a recommended starting point.
53. As a visitor, I want to select either available examination freely, so that I can reflect upon the matters most relevant to me.
54. As a visitor, I want to access my audience-specific examination without completing the universal examination first, so that I retain control over my reflection.
55. As a visitor with only one available examination, I want to bypass examination selection, so that I do not encounter an unnecessary screen.
56. As a visitor, I want unavailable audience-specific examinations omitted, so that the experience contains no empty or unfinished destinations.
57. As a visitor, I want previously opened examinations to be subtly identified, so that I can orient myself.
58. As a visitor, I want to access my personal summary from the examination overview, so that I can review my reflections whenever necessary.

### Section overview

59. As a visitor, I want to see an examination's available sections before opening its questions, so that I understand its scope.
60. As a visitor, I want sections to follow the organization of the curated examination, so that the application respects the source material.
61. As a visitor, I want to select any available section, so that I can navigate freely.
62. As a visitor, I want previously visited sections to be identified, so that I can remember where I have been.
63. As a visitor, I want visited indicators to represent navigation history only, so that they do not imply spiritual accomplishment.
64. As a visitor undertaking an examination without sections, I want to access its questions directly, so that artificial navigation levels are avoided.
65. As a visitor revisiting an examination, I want to see its section overview, so that I can decide where to resume.
66. As a visitor, I want to return to the examination overview when multiple examinations are available, so that I can switch examinations.
67. As a visitor, I want access to my personal summary from the section overview, so that reviewing reflections remains convenient.

### Examination workspace

68. As a visitor, I want to read examination questions within meaningful sections, so that related moral considerations remain together.
69. As a visitor, I want all questions belonging to the current section available together, so that I am not required to navigate through individual question screens.
70. As a visitor, I want to know which examination I am undertaking, so that I remain oriented.
71. As a visitor, I want to know which section I am examining, so that I understand the context of its questions.
72. As a visitor, I want Previous and Next navigation, so that I can follow a recommended path.
73. As a visitor, I want to navigate directly to other sections, so that I am not restricted to a linear journey.
74. As a visitor, I want compact access to section navigation, so that navigation does not overwhelm the examination questions.
75. As a visitor, I want to access the full section overview whenever necessary, so that I can explore the examination's structure.
76. As a visitor with multiple examinations, I want to switch between them without repeating spiritual preparation, so that they remain part of one examination session.
77. As a visitor, I want marked questions preserved when switching examinations, so that my reflections are not lost.
78. As a visitor, I want a natural transition from the final section of the universal examination to my audience-specific examination when available, so that I can follow the recommended journey.
79. As a visitor reaching the final section of the last examination in the recommended sequence, I want an action to review my reflections, so that I can proceed naturally toward the conclusion.
80. As a visitor, I want to review my reflections at any point during the examination, so that I can revisit matters I have marked.
81. As a visitor, I want to reflect without mandatory responses, so that the examination remains a private spiritual exercise.
82. As a visitor, I want the application to avoid completion percentages and progress scores, so that my spiritual reflection is not reduced to measurable tasks.
83. As a visitor, I want the guide's presence to remain understated during the examination, so that my attention remains directed toward God and the matters under reflection.

### Marking questions

84. As a visitor, I want to mark a question for reflection, so that I can remember it later.
85. As a visitor, I want marking to be optional, so that I can reflect privately without interacting with every question.
86. As a visitor, I want a bookmark control rather than a Yes or No response, so that marking does not constitute an admission of sin.
87. As a visitor, I want the marking action labeled "Mark for reflection," so that its purpose is clear.
88. As a visitor, I want to remove a mark, so that I can reconsider my selections.
89. As a visitor, I want marking and unmarking to take effect immediately, so that the interaction remains convenient.
90. As a visitor, I want marked questions distinguishable through their bookmark indicators, so that I can recognize them.
91. As a visitor, I want question typography and primary text color to remain unchanged when marked, so that marked questions do not resemble warnings or errors.
92. As a visitor, I want marking controls separate from educational controls, so that learning about a question does not accidentally mark it.
93. As a visitor, I want my marked questions preserved throughout the active examination, so that navigation does not discard them.
94. As a visitor, I want the application to avoid displaying a running count of marked questions, so that the experience does not resemble a tally of sins.
95. As a visitor, I want the application to remain neutral when I mark or unmark questions, so that it does not claim to evaluate my moral condition.
96. As a visitor, I want the ability to complete an examination without marking any questions, so that marking remains entirely voluntary.

### Contextual moral teachings

97. As a visitor, I want to understand unfamiliar moral concepts encountered during the examination, so that I can better form my conscience.
98. As a visitor, I want relevant educational content accessible from its associated examination question, so that I do not need to search independently.
99. As a visitor, I want educational content hidden until requested, so that the examination remains focused and readable.
100. As a visitor, I want educational explanations to expand inline, so that I remain within the context of the examination.
101. As a visitor, I want to close an educational explanation, so that I can return my attention to reflection.
102. As a visitor, I want educational interactions available only where curated material exists, so that I am not presented with misleading or unfinished functionality.
103. As a visitor, I want authoritative sources clearly identified, so that I can understand the basis of the teaching.
104. As a visitor, I want original application guidance distinguishable from curated examination questions and Catholic teachings, so that their respective authority remains clear.
105. As a visitor, I want to access authoritative external references where available, so that I can study a teaching further.
106. As a visitor, I want opening an external reference to preserve my active examination, so that my reflections are not lost.

### Personal summary

107. As a visitor, I want to review all questions I have marked, so that I can remember the matters I identified during reflection.
108. As a visitor, I want marked questions from both examinations included in one personal summary, so that I can review my reflections together.
109. As a visitor, I want marked questions organized by their original examination and section, so that their moral context is preserved.
110. As a visitor, I want marked questions to retain their original wording, so that my selections are not transformed into declarations of sin.
111. As a visitor, I want to remove marked questions directly from the summary, so that I can revise my personal reference.
112. As a visitor, I want to return to the examination from the summary, so that I can continue reflecting.
113. As a visitor, I want to return to the examination section I previously occupied, so that reviewing my summary does not interrupt my train of thought.
114. As a visitor, I want my previous scroll position restored where practical, so that I can resume reading naturally.
115. As a visitor, I want reviewing my summary to remain distinct from concluding the examination, so that I can review it multiple times.
116. As a visitor who has marked no questions, I want a neutral empty summary, so that the application does not draw spiritual conclusions from my selections.
117. As a visitor, I want my summary free of spiritual scores, judgments and classifications of my moral condition, so that it remains a personal reference.
118. As a visitor, I want to explicitly choose when to conclude my examination, so that the application does not determine spiritual completion on my behalf.

### Optional export

119. As a visitor, I want to optionally export my personal reflections, so that I can retain a reference for Confession or private reflection.
120. As a visitor, I want the exported document generated locally on my device, so that my marked questions are not transmitted to the application server.
121. As a visitor, I want to download my personal reference, so that I can access it outside the application.
122. As a visitor, I want to share my locally generated reference using supported device functionality, so that I can choose how to retain or send it.
123. As a visitor, I want to use my own email application when sharing by email, so that the application does not need to collect my email address.
124. As a visitor, I want exporting to remain optional, so that I can conclude without retaining a record.
125. As a visitor, I want to revise my reflections after exporting, so that an export does not prematurely terminate my examination.

### Spiritual conclusion

126. As a visitor, I want to conclude after reviewing and optionally exporting my reflections, so that the journey ends spiritually rather than administratively.
127. As a visitor, I want to conclude without visiting every section, so that the application respects my freedom and circumstances.
128. As a visitor, I want access to a traditional Catholic Act of Contrition, so that I can express sorrow for sin and a desire for conversion.
129. As a visitor, I want encouragement to trust in God's mercy, so that I conclude with hope.
130. As a visitor, I want encouragement toward amendment of life and sacramental Confession when appropriate, so that the examination points beyond itself.
131. As a visitor, I want to pray without timers or verification, so that my prayer remains a personal spiritual act.
132. As a visitor, I want the conclusion to return to a contemplative composition, so that the journey has a meaningful sense of closure.
133. As a visitor, I want to return to my personal reflections before ending the session, so that I can reconsider them if necessary.
134. As a visitor, I want an explicit Return Home action, so that I can knowingly conclude the session.

### Session lifecycle and privacy

135. As a visitor, I want my audience selection and marked questions maintained only for the active examination, so that the application does not create a personal history.
136. As a visitor, I want my personal examination state held in temporary client-side memory, so that it is not persisted.
137. As a visitor, I want marked questions excluded from backend requests, so that my private reflections remain on my device.
138. As a visitor, I want my personal examination information excluded from application logs, analytics and error reports, so that incidental systems do not capture my reflections.
139. As a visitor, I want personal examination state excluded from URLs, so that it is not exposed through browser history or shared links.
140. As a visitor, I want to abandon an examination at any stage, so that I remain in control of the experience.
141. As a visitor with marked questions, I want confirmation before abandoning the examination through application navigation, so that I do not accidentally lose my reflections.
142. As a visitor, I want ordinary navigation to preserve my examination state, so that I do not need to repeatedly confirm navigation.
143. As a visitor, I want changing my audience after beginning the examination to require a new examination, so that incompatible reflections are not retained.
144. As a visitor, I want refreshing or closing the application to discard temporary examination state, so that it is not restored from persistent storage.
145. As a visitor, I want completing the examination to discard all temporary personal state, so that the next examination begins independently.
146. As a visitor, I want browser Back and Forward navigation to respect the active examination session, so that navigation behaves predictably.
147. As a visitor, I want discarded examination sessions to remain discarded, so that browser history cannot restore private reflections.
148. As a visitor accessing a session-dependent destination without an active examination, I want to be returned home, so that I do not encounter a broken or partially initialized experience.

### Content availability and reliability

149. As a visitor, I want examination content retrieved before it is needed where practical, so that navigation feels responsive.
150. As a visitor, I want failed content retrieval clearly communicated, so that I do not unknowingly undertake an incomplete examination.
151. As a visitor, I want to retry failed content retrieval, so that temporary service failures do not unnecessarily end my journey.
152. As a visitor, I want an unavailable audience-specific resource distinguished from a resource that failed to load, so that the application behaves accurately.
153. As a visitor, I want to continue examining my conscience after a temporary connectivity loss when the required content has already loaded, so that my reflection is not unnecessarily interrupted.
154. As a visitor, I want navigation, marking and summary review to operate without additional server communication once their required content is available, so that the experience remains responsive and private.

### Mobile-first experience and accessibility

155. As a mobile visitor, I want the application designed primarily for my device, so that the experience is comfortable and intentional.
156. As a desktop visitor, I want access to the same capabilities available on mobile, so that larger screens do not introduce a different application flow.
157. As a visitor, I want layouts adapted to my screen size, so that I can read and navigate comfortably.
158. As a touch-screen visitor, I want appropriately sized interactive controls, so that marking and navigating are easy.
159. As a keyboard user, I want to navigate and operate the application without a pointer, so that the complete experience remains accessible.
160. As a screen-reader user, I want meaningful labels and semantic navigation, so that I can understand and operate the application.
161. As a visitor, I want marking and navigation states communicated through more than color alone, so that their meaning remains accessible.
162. As a visitor sensitive to motion, I want the application to respect reduced-motion preferences, so that cinematic transitions do not prevent me from using it.
163. As a visitor, I want consistent light and dark color schemes, so that I can reflect comfortably in different environments.
164. As a visitor, I want the application to preserve its artistic identity throughout the journey, so that the experience feels cohesive.
165. As a visitor, I want the examination workspace to prioritize readability and functionality, so that artistic presentation supports rather than obstructs reflection.

## Implementation Decisions

### Application-wide principles

- The application is exclusively an Examination of Conscience application.
- Its experience is explicitly Roman Catholic.
- The application follows the established Contemporary Sacred Minimalism design system.
- The narrative voice is wise, compassionate, restrained and contemplative.
- The application is designed mobile first, with responsive enhancements for larger screens.
- Mobile and desktop provide equivalent functionality.
- The application must not introduce gamification, spiritual scoring or artificial completion requirements.
- The application must not assess whether the visitor has committed a sin, determine culpability or evaluate the visitor's spiritual condition.
- The application must distinguish curated Catholic content from original narrative guidance.
- Existing architectural conventions and established design-system decisions must be respected.

### Screen responsibilities

The application consists of eight distinct screen types.

| Screen                | Responsibility                                                              |
| --------------------- | --------------------------------------------------------------------------- |
| Home                  | Welcome the visitor and provide the entry point.                            |
| Audience selection    | Determine the applicable audience.                                          |
| Spiritual preparation | Provide recollection, prayer and practical guidance.                        |
| Examination overview  | Present multiple available examinations.                                    |
| Section overview      | Present the structure of a selected examination.                            |
| Examination workspace | Provide questions, navigation, marking and contextual teachings.            |
| Personal summary      | Present and allow revision of marked questions and provide optional export. |
| Spiritual conclusion  | Provide prayer, encouragement and explicit session completion.              |

These are screen responsibilities, not prescribed component names, module boundaries or route paths.

Export, abandonment confirmation and session termination are actions rather than dedicated screens.

### Application flow

The standard journey is:

1. Home.
2. Audience selection.
3. Spiritual preparation.
4. Examination overview, when multiple examinations are available.
5. Section overview, when the selected examination contains sections.
6. Examination workspace.
7. Personal summary.
8. Optional export.
9. Spiritual conclusion.
10. Session termination and return home.

The flow adapts to the available content.

When only one examination is available, bypass the examination overview.

When an examination has no internal sections, bypass its section overview.

Do not introduce separate welcome, examination-generation, audience-confirmation or export pages.

### Home page

- The home page contains one primary menu item: "Begin Examination."
- Selecting Begin Examination opens audience selection directly.
- Previously specified independent entry points to the Ten Commandments and Precepts of the Church are superseded.
- Existing approved home page content and visual direction otherwise remain applicable.

### Audience determination

Audience selection is required before beginning the examination.

The available audience categories and audiences are determined by the existing curated domain data.

The currently known categories and audiences are:

| Category         | Audience           | Examination availability |
| ---------------- | ------------------ | ------------------------ |
| Lay state        | Single             | Universal and specific   |
| Lay state        | Married            | Universal and specific   |
| Lay state        | Widowed            | Universal                |
| Clerical state   | Bishop             | Universal                |
| Clerical state   | Priest             | Universal                |
| Clerical state   | Deacon             | Universal                |
| Consecrated life | Religious          | Universal                |
| Consecrated life | Consecrated virgin | Universal                |

The selection interaction progressively reveals audiences belonging to the selected category on the same screen.

Only one audience may be selected in v0.

Earlier selections remain editable until the visitor continues. Changing an audience category invalidates incompatible audience selections.

Do not introduce questions concerning sex, children, occupation, age or other circumstances that do not affect the available examination content.

Do not introduce support for overlapping audiences in v0.

The visitor explicitly confirms their selection through a Continue action.

An audience without a specific examination receives the universal examination.

### Examination content

- The universal examination is available to every supported audience.
- Audience-specific examinations are included when available.
- Universal and audience-specific examinations retain separate identities.
- Preserve examination titles, section organization, question wording and available source attribution.
- Include all applicable curated questions.
- Do not generate examination questions dynamically using artificial intelligence.
- Do not rewrite questions during personalization.
- Resolve substantially equivalent questions through deliberate content curation rather than runtime semantic deduplication.
- Adapt navigation to the structure of the available content.
- Do not assume every examination is organized around the Ten Commandments.
- Do not introduce artificial sections solely to satisfy a uniform navigation hierarchy.

### Spiritual preparation

Spiritual preparation includes:

- A concise invitation to recollection.
- One curated traditional Catholic opening prayer.
- Brief guidance concerning private reflection.
- An explanation of the bookmark interaction.
- An explicit action to begin reflection.

The prayer is immediately visible.

Preparation is self-paced. The application does not verify prayer, impose waiting periods or record spiritual activity.

The exact prayer and narrative content are defined separately.

### Examination navigation

The examination navigation hierarchy consists of:

1. Available examinations.
2. Sections belonging to the selected examination, where applicable.
3. Questions belonging to the selected section or unsectioned examination.
4. Contextual educational content.

Contextual educational content is not a separate navigation level requiring departure from the current examination screen.

The universal examination is presented first as the recommended starting point.

Visitors may navigate freely between available examinations and sections.

Provide Previous and Next navigation where applicable.

Provide compact access to section navigation within the examination workspace.

Provide access to the full section overview.

Provide access to examination switching when multiple examinations exist.

Do not display examination-switching controls when only one examination is available.

Returning to an examination through its overview opens its section overview when applicable.

At the end of the universal examination, provide a natural transition to the applicable audience-specific examination.

At the end of the final examination in the recommended sequence, provide a natural transition to the personal summary.

The visitor may review reflections without completing any prescribed navigation sequence.

### Navigation history

Maintain temporary navigation history sufficient to identify previously opened examinations and sections.

Visited indicators describe navigation history exclusively.

Do not introduce:

- Spiritual completion indicators.
- Progress percentages.
- Completion checkmarks implying moral achievement.
- Rewards, achievements or streaks.
- Running counts of marked questions.

### Reflection and marking

The examination workspace displays related questions together.

Questions do not require Yes or No responses.

Provide an independent bookmark control associated with each examination question.

The marking action is labeled "Mark for reflection."

Marking indicates only that the visitor wishes to remember the question.

Marking does not constitute:

- An admission of sin.
- A declaration of guilt.
- A statement concerning culpability.
- Evidence that an examination question has been fully considered.

Marking is optional and reversible.

Marked questions retain their normal typography and primary text color. The bookmark indicator communicates the marked state.

Marking and educational interactions are independent.

Do not introduce free-text reflections, personal notes or descriptions of sins in v0.

The application must not respond emotionally or evaluatively to marking interactions.

### Contextual moral teachings

Provide contextual educational interactions only where corresponding curated content or explicit content relationships exist.

Educational content remains hidden by default and expands inline upon request.

Educational content may include relevant moral concepts, offenses, explanations and authoritative references supported by the existing content model.

Do not infer theological relationships dynamically.

Do not invent educational content to fill gaps.

Clearly distinguish:

- Curated examination questions.
- Original narrative guidance.
- Catholic moral teachings.
- Source references.

External reference navigation must preserve the active examination session where the browser supports doing so.

### Personal summary

The personal summary aggregates marked questions across the active examination session.

Preserve the questions' original wording and their examination and section associations.

The visitor may:

- Review marked questions.
- Remove marks.
- Return to the examination.
- Optionally export a personal reference.
- Explicitly conclude the examination.

Opening the summary does not conclude the examination.

Returning from the summary restores the preceding examination context and, where practical, its scroll position.

An empty summary presents a neutral state and permits the visitor to conclude.

Do not infer spiritual significance from the presence, absence, number or nature of marked questions.

### Export boundary

The application supports optional local generation of a personal reference intended for use outside the application.

The export mechanism must not transmit marked questions to the backend.

Email sharing must use the visitor's own email application or supported device-sharing functionality.

Provide a download alternative where native file sharing is unsupported.

Exporting does not terminate the examination.

Detailed document contents, formatting, supported export formats and export-specific interactions are deferred to a separate specification.

Do not interpret this application flow specification as approval of the detailed export design.

### Spiritual conclusion

The spiritual conclusion occurs after summary review and optional export.

It includes:

- A traditional Catholic Act of Contrition.
- Encouragement toward conversion and amendment of life.
- An invitation to trust in God's mercy.
- Encouragement toward sacramental Confession when appropriate.
- An explicit Return Home action.

The conclusion uses a contemplative composition consistent with the home page.

The visitor is not required to confirm that they prayed.

The visitor may return to the personal summary before ending the session.

Returning home through the final conclusion terminates the examination session.

Exact prayers, narrative wording and chapter titles are defined separately.

### Temporary examination session

The application is stateless with respect to personal examination information.

A temporary examination session may contain:

- Selected audience category.
- Selected audience.
- Available examination associations.
- Current examination.
- Current section.
- Previously visited examinations and sections.
- Marked question identifiers and their associations.
- Temporary navigation and reading-position information.

Personal examination state resides exclusively in temporary client-side memory.

Do not persist personal examination state to:

- Backend services.
- Databases.
- Local storage.
- Session storage.
- IndexedDB.
- Persistent application caches.
- Cookies.

Do not include private examination state in URLs, analytics events, application logs or error-reporting payloads.

Public examination content and private examination state are separate concerns.

Public curated content may be retrieved and cached according to appropriate application conventions.

Nonpersonal application preferences, such as color scheme, may follow the established design-system persistence rules.

### Session termination

Terminate and discard personal examination state when:

- The visitor completes the spiritual conclusion and returns home.
- The visitor explicitly abandons the examination.
- The visitor begins a replacement examination to change their audience.
- The application is refreshed or closed.

When abandonment through application navigation would discard marked questions, require confirmation.

Do not require abandonment confirmation for ordinary navigation within an active examination.

Browser-level departure warnings may be used where supported, but the application must not promise recovery of private state.

Normal browser navigation must respect the active session.

Browser history must not restore discarded examination state.

Session-dependent destinations accessed without an active session return the visitor home.

### Content retrieval

Retrieve required public examination content as early as practical during audience selection and spiritual preparation.

Once the content required for the examination has loaded, navigation, marking and summary interactions must not depend upon additional server communication.

The visitor should be able to continue working with successfully retrieved content during temporary connectivity loss.

Distinguish legitimate absence of an audience-specific examination from failure to retrieve an available examination.

Required-content retrieval failures produce a recoverable error with a retry option.

Do not silently present an incomplete examination as though all required content loaded successfully.

Do not introduce persistent offline personal sessions.

### Design and accessibility

Use the established application design system rather than introducing an independent styling architecture.

The design is mobile first.

Larger layouts may enhance navigation and presentation but must not introduce capabilities unavailable on mobile.

Prioritize:

- Readable typography.
- Appropriate touch targets.
- Semantic headings and navigation.
- Keyboard operability.
- Meaningful accessible names.
- Visible focus states.
- Accessible state indicators.
- Light and dark color schemes.
- Reduced-motion support.
- Responsive layouts without unintended horizontal overflow.

The home page, spiritual preparation and spiritual conclusion may emphasize contemplative composition.

The examination workspace prioritizes readability, orientation and interaction efficiency.

Detailed visual compositions are defined by individual screen specifications.

## Testing Decisions

### Testing principles

A good test establishes an observable claim about application behavior.

Tests must exercise externally observable behavior rather than internal implementation details.

Do not assert private component state, implementation-specific hook usage or incidental component hierarchy.

Select the appropriate test level for each behavior and failure mode.

Use focused unit tests where application rules can be exercised independently. Use integration tests where behavior depends upon navigation, rendering, data retrieval or interaction between multiple parts of the application.

Use end-to-end tests where verification requires the complete user journey or real browser behavior.

Do not substitute one test level for another when distinct risks warrant separate verification.

Inspect existing test conventions, utilities and prior art before introducing new patterns.

### Behaviors to verify

#### Home and entry

- Begin Examination is the only primary home page menu item.
- Begin Examination opens audience selection directly.
- Starting a new examination does not restore previous personal examination state.

#### Audience determination

- Available audience categories are presented.
- Selecting a category reveals its applicable audiences.
- Only one audience can be selected.
- Changing a category clears incompatible selections.
- Continue is unavailable until a valid selection exists.
- The visitor can revise selections before continuing.
- Confirming an audience opens spiritual preparation.
- Unsupported audience-specific examinations do not prevent universal examination access.

#### Examination availability

- A married person receives the universal examination and the examination for married persons.
- A single person receives the universal examination and the examination for single persons.
- Other currently supported audiences receive the universal examination.
- Unavailable specific examinations are omitted.
- Legitimately absent examinations are distinguished from retrieval failures.
- Examination identity, ordering and section associations are preserved.

#### Spiritual preparation

- The opening prayer and practical guidance are available.
- The bookmark interaction is explained.
- The visitor can proceed without verifying prayer or satisfying a timer.
- Multiple available examinations lead to the examination overview.
- A single available examination bypasses the examination overview.

#### Navigation

- Examinations with sections open their section overview.
- Examinations without sections open their questions directly.
- Previous and Next navigate appropriately.
- Visitors can jump directly to available sections.
- Visitors can switch examinations without repeating preparation.
- Previously opened examinations and sections are identified.
- Navigation history is not presented as spiritual completion.
- The recommended path transitions to the audience-specific examination where applicable.
- The final examination provides a natural transition to summary review.
- Examination-switching controls are omitted when only one examination exists.
- Summary review is accessible from all applicable examination screens.

#### Marking

- An unmarked question can be marked for reflection.
- A marked question can be unmarked.
- Bookmark state is communicated visually and accessibly.
- Marked questions retain their normal primary text presentation.
- Marks survive navigation within the active examination.
- Marks survive switching between examinations.
- Marks are not duplicated through repeated interactions.
- Educational interactions do not change marking state.
- Marking does not require Yes or No responses.
- The visitor can proceed without marking questions.

#### Contextual education

- Educational controls are displayed only where curated content exists.
- Requesting educational content expands it inline.
- Expanded content can be dismissed.
- Available source attribution is displayed.
- External reference interactions preserve the active examination where supported.
- Educational interactions do not disrupt private reflection state.

#### Personal summary

- The summary includes marked questions from all available examinations.
- Questions retain their original examination and section associations.
- Original question wording is preserved.
- Unmarked questions are excluded.
- Removing a mark updates the summary and examination.
- The visitor can return to the preceding examination context.
- An empty summary permits continuation.
- Reviewing the summary does not terminate the session.
- Concluding does not require every section to have been visited.

#### Export boundary

- Export generation does not transmit marked questions to the backend.
- Exporting does not terminate or modify the active examination.
- Visitors may proceed without exporting.

Detailed document-generation tests are defined in the export specification.

#### Spiritual conclusion

- Conclude Examination opens the spiritual conclusion.
- Prayer does not require verification or a mandatory waiting period.
- Visitors can return to the personal summary.
- Return Home terminates the session and presents the home page.

#### Privacy and session lifecycle

- Personal examination state survives ordinary application navigation.
- Personal examination state is not written to persistent browser storage.
- Marked questions are not transmitted to backend services.
- Private examination information is excluded from relevant URLs and telemetry.
- Abandoning an examination containing marked questions requires confirmation.
- Canceling abandonment preserves the session.
- Confirming abandonment discards the session.
- Changing the audience after beginning requires a replacement examination.
- Refreshing does not restore personal examination state.
- Completing an examination discards personal state.
- Browser history does not resurrect discarded sessions.
- Session-dependent destinations without an active session return home.

#### Content retrieval and failure handling

- Required content loads successfully.
- Retrieval failures present a recoverable error.
- Retrying a failed retrieval can restore the expected journey.
- Missing specific content and failed retrieval produce distinct behavior.
- Loaded examination content remains usable during temporary connectivity loss.
- Marking, navigation and summary review do not require additional server communication once their required content is available.

#### Responsive behavior and accessibility

- The full application journey is operable on mobile.
- Desktop provides equivalent capabilities.
- Interactive controls are operable by keyboard.
- Controls have meaningful accessible names.
- Current navigation and marking states are accessible.
- Light and dark themes preserve functionality and readability.
- Reduced-motion preferences are respected.
- Supported viewport sizes do not introduce unintended horizontal overflow.

### End-to-end journeys

Verify representative journeys covering:

1. A married person undertaking both available examinations, marking questions, reviewing reflections and concluding.
2. A single person receiving the applicable audience-specific examination.
3. A visitor receiving only the universal examination.
4. A visitor concluding without marking questions.
5. A visitor reviewing reflections, returning to the examination and revising marks.
6. A visitor abandoning an examination containing marked questions.
7. A visitor experiencing a recoverable content retrieval failure.
8. A visitor continuing with loaded examination content after connectivity is interrupted.
9. A visitor attempting to revisit a discarded examination through browser navigation.

## Out of Scope

- Public-facing application naming and branding changes.
- Additional independent application entry points.
- Account creation and authentication.
- Personal profiles.
- Examination histories.
- Confession histories and date tracking.
- Persistent personal examination sessions.
- Cross-device synchronization.
- Multiple simultaneous audience selections.
- Sophisticated vocation and responsibility classification.
- Personalization based on sex, age, children or occupation.
- Creation of additional audience-specific examination resources.
- Artificial intelligence-generated examination questions.
- Artificial intelligence-generated theological explanations.
- Automated theological relationship inference.
- Runtime semantic deduplication of examination questions.
- Yes or No examination responses.
- Free-text reflections and personal notes.
- Recording admissions of sin.
- Spiritual assessments, culpability determinations and sin classification based on visitor responses.
- Progress scoring, rewards, achievements and gamification.
- Independent prayer-library functionality.
- Server-side document generation.
- Application-operated email delivery.
- Detailed export formats, document contents, document appearance and export-specific interaction design.
- Exact opening prayer and Act of Contrition selection.
- Final narrative wording and chapter titles.
- Detailed visual design of individual screens.
- Installation and full offline application support.
- Repository restructuring unrelated to the approved application flow.

## Further Notes

### Specification authority

This document establishes the approved application-wide behavior, navigation, responsibilities and constraints for v0.

It supersedes conflicting application flow decisions from earlier design discussions.

In particular:

- The home page has only one primary menu item.
- Audience selection occurs on one progressively revealed screen.
- Only one audience may be selected.
- Universal and audience-specific examinations remain distinct.
- The examination overview uses nested navigation rather than a unified expandable examination atlas.
- Navigation adapts to the number and structure of available examinations.
- Questions are marked for reflection rather than answered.
- The application is designed mobile first.
- Private examination information is temporary and is not persisted.

### Existing domain model

The currently known audience categories, audiences and audience-specific examinations originate from repository migration and seed files.

They are not confirmed live database contents.

Generated examination identifiers are unknown.

Inspect the existing repository and content model before making implementation decisions that depend upon their structure.

Do not invent database identifiers, resource structures or relationships.

### Relationship to feature specifications

This document is the governing application flow specification.

Individual feature specifications define detailed content, visual composition, interactions and implementation requirements for their respective responsibilities.

Those specifications must conform to this document.

Deferred design decisions must not be treated as approved merely because they appeared in exploratory prototypes.

### Implementation guidance

Use the existing repository's architecture, conventions, glossary, architectural decision records and established design-system specification as grounding.

Before implementing an individual feature:

1. Identify its governing requirements in this specification.
2. Read the applicable feature specification.
3. Inspect the relevant existing implementation and prior art.
4. Identify conflicts, missing requirements and unresolved decisions.
5. Establish an implementation and testing plan.
6. Implement only the approved scope.

Do not implement deferred features or invent missing theological content.

Do not interpret the approval of the application flow as approval to implement every feature simultaneously.
