# IlmIzlab — Architecture

## Product
Uzbek-first offline learning platform. Technical terminology includes Russian and English equivalents. Six academies: IT, automotive electronics, chip tuning, physics, mathematics and English.

## Proposed stack
React Native, Expo, TypeScript, Expo Router, SQLite, SVG and compatible animation libraries. Pin compatible dependencies after checking the selected Expo SDK.

## Structure
- app/: navigation and screens
- src/design/: tokens and reusable UI
- src/features/: academy, lesson, assessment, progress, notes
- src/content/: versioned subject catalogs and lessons
- src/database/: migrations and repositories
- src/simulations/: offline interactive models
- assets/: original or appropriately licensed local illustrations
- tests/: content, calculation and persistence checks

## Learning model
Academy → level → module → lesson → practice → assessment. Stable IDs, prerequisites, objectives, Uzbek explanations, terminology, worked examples, visual references, exercises, explanations and sources. Progress is stored separately from content. Mastery requires practical experience beyond app completion.

## Design
Muted slate/teal surfaces, mint accents, warm highlights, readable typography, clear visual hierarchy. Accessible contrast and reduced-motion support. Avoid repetitive full-width button lists.

## Safety and quality
Automotive and ECU lessons use safe simulations first. No emissions defeat or unsafe vehicle modifications. Validate formulas, examples, translations and illustrations. Never execute arbitrary learner code in the app process. No secrets in public repository. Preserve user data through migrations.

## Delivery gates
Foundation; design prototype; navigation and persistence; subject curricula; interactive lessons; assessments and analytics; offline and accessibility QA; Android device testing; release. No stage is considered verified without evidence.
