# IlmIzlab — Master specification

## Mission
Build an offline-first Uzbek learning platform from fundamentals to advanced professional practice. Do not equate course completion with professional certification.

## Experience
Home: today's activity, continue learning, subject cards, actual progress. No mandatory daily time target. Academy: visual level roadmap, prerequisites, module overview. Lesson: objectives, plain Uzbek theory, illustrated explanation, worked examples, interactive practice, quiz with feedback, notes and bookmarks. Search across subjects. Profile: local name, optional surname, achievements, bookmarks, notes, settings, backup and history. No fake progress or decorative controls.

## Content contract
Stable ID, academy, level, module, prerequisites, estimated duration, objectives, theory blocks, glossary (Uzbek/Russian/English), worked examples, visual assets with alt text and provenance, simulation references, exercises, answer explanations and review status. Each module ends with practical assessment. Publish only reviewed material; distinguish draft from available lessons.

## Engineering
Expo React Native TypeScript, Expo Router, SQLite migrations, local assets, accessible reusable components. Verify SDK compatibility before pinning packages. Keep curriculum independent from UI and persistence. No arbitrary code execution. Use parameterized SQL, transactional backup restore and schema validation. No credentials in public repository.

## Release process
1. Design prototype and approval.
2. Compatible Expo scaffold and navigation.
3. Content schema, database and lesson renderer.
4. One complete vertical slice per subject, verified before expanding.
5. Expand curricula progressively; verify calculations, translations and examples.
6. Interactive simulations, assessments, spaced review, analytics.
7. Offline, accessibility, performance and Android device QA.
8. Preview APK after passing checks.

Each stage: inspect existing files, implement, test, document limitations, commit. Do not claim tests passed without execution. Do not delete old repositories or publish paid builds without permission.

## Confirmed product decisions
No registration, login, password or server account. First launch asks for name and optional surname only. No mandatory daily study duration or time allocation. Track active study time automatically per academy, excluding background and idle time. Learners choose any subject freely and resume their last lesson. Navigation labels: Bosh sahifa, Fanlar, Natijalar, Profil.

## Confirmed visual learning direction
No video lessons or video downloads. Prioritize original structured diagrams, labeled illustrations, offline animations and interactive virtual laboratories across all six academies. Keep learning assets local and lightweight. Audio remains a proposed feature: optional feedback sounds and pronunciation or narration, with controls; confirm scope before implementation. Visuals must teach the underlying concepts, not merely decorate screens. Automotive and ECU experiments are simulations first; real practice requires appropriate supervision.
