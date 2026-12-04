# Task 1: Portfolio Content Audit and Placeholder Inventory

Act as a senior frontend engineer and technical content strategist.

## Objective
Inspect the existing portfolio repository and identify all content that needs to be replaced, rewritten, verified, or removed before the portfolio is production-ready.

The target audience is:
- Recruiters and hiring managers hiring Senior/Lead Frontend Engineers.
- Experienced frontend engineers evaluating technical depth.

## Instructions

1. Inspect the complete application structure.
2. Identify all placeholder text, fake links, incomplete content, generic descriptions, and unsupported claims.
3. Review the following areas:
   - Introduction / Hero
   - Service History
   - Projects
   - About
   - Technical Skills
   - Contact
   - Footer
4. Identify content that could communicate professional engineering experience more effectively.
5. Identify missing information required to create credible project case studies.
6. Separate verified facts from assumptions and information requiring confirmation.

## Important professional constraints

Do not invent:
- Performance metrics.
- Team sizes.
- User counts.
- Revenue impact.
- Architecture ownership.
- Mentoring responsibilities.
- Cross-team leadership.
- Business outcomes.

The portfolio owner has approximately 9 years of total experience and 7 years of frontend experience.

Known professional context:
- Current company: Dassault Systèmes.
- Current product areas: Protocol Optimisation and Performance Analytics.
- Scenario Comparison is a feature within Protocol Optimisation, NOT a separate product.
- React, Next.js, JavaScript and TypeScript are relevant technologies.
- Has independently owned features end-to-end.
- Has led code reviews.
- Has refactored components, removed duplicate logic, improved performance and added tests.
- Has worked on JavaScript-to-TypeScript migration.
- Has worked on Jest/Enzyme to React Testing Library migration.
- Has worked with GitHub Actions for manual and automated deployments.

Do not assume all these technologies or activities apply to every project.

## Deliverables

Create a structured report containing:

1. Complete placeholder inventory with file paths and line references.
2. Content quality assessment by section.
3. Unsupported claims or potentially misleading content.
4. Missing professional information.
5. Recommended content structure.
6. Suggested implementation sequence.
7. Files likely to require modification in subsequent tasks.

## Restrictions

- Do not modify application files.
- Do not install dependencies.
- Do not redesign components.
- Do not rewrite content yet.
- Do not introduce new libraries.

At the end, provide:
- Audit findings.
- Highest-priority issues.
- Questions requiring portfolio-owner confirmation.
- Recommended next task.

Wait for approval before proceeding to Task 2.


# Task 2: Professional Positioning and Portfolio Content Implementation

Act as a senior frontend engineer and technical portfolio strategist.

## Objective

Replace the placeholder portfolio content with credible, recruiter-oriented professional content for a Senior/Lead Frontend Engineer.

The target audience:
1. Recruiters and hiring managers.
2. Experienced frontend engineers evaluating technical depth.

Preserve the existing visual identity, component design, typography, colors, spacing, and overall editorial direction.

## 1. Verified professional background

Use these facts as the foundation:

- Name: Nitesh Kumar Mishra.
- Total experience: approximately 9 years.
- Frontend experience: approximately 7 years.
- Current company: Dassault Systèmes.
- Current designation: Research and Development Engineer.
- Current product areas:
  - Protocol Optimisation.
  - Performance Analytics.
- Scenario Comparison is a feature within Protocol Optimisation, NOT a separate product.
- Previous organizations:
  - Capgemini / GE Digital.
  - Broadridge / Bridgenet PS.

### Verified technical experience

- React.
- Next.js.
- JavaScript.
- TypeScript.
- HTML and CSS.
- React Redux and styled-components in the GE Digital project context.
- JavaScript-to-TypeScript migration.
- Jest/Enzyme to React Testing Library migration.
- GitHub Actions for manual and automated deployments.
- Component refactoring.
- Duplicate-logic removal.
- Performance improvement work.
- Test implementation.
- Independent end-to-end feature ownership.
- Code reviews.

Do not automatically associate every technology or achievement with every employer.

## 2. Professional positioning

Position the portfolio for both:

- Senior Frontend Engineer.
- Lead Frontend Engineer.

The positioning should communicate:

- Strong frontend engineering fundamentals.
- React and TypeScript experience.
- Complex enterprise application development.
- Feature ownership.
- Maintainable and testable frontend architecture.
- Performance and code quality.
- Engineering collaboration and code reviews.
- Continuous improvement of frontend systems.

Do not claim:
- Formal people management.
- Mentoring responsibilities.
- Organization-wide architecture ownership.
- Cross-team technical leadership.
- Staff/Principal-level authority.

Unless separately verified, these claims must not appear.

## 3. Rewrite the following sections

### Hero / Introduction

Create a concise, memorable introduction.

It should answer:
- Who is this engineer?
- What frontend problems does this engineer solve?
- What technologies and engineering practices are central?
- Why should a recruiter explore the portfolio?

Avoid generic descriptions such as "passionate developer" or "results-driven professional."

Keep the existing Odia greeting and cultural design identity.

### Service History

Rewrite the Dassault Systèmes entry around the two product areas:

**Protocol Optimisation**
- Describe the product context at a public-safe level.
- Highlight verified feature ownership.
- Include Scenario Comparison as a feature within this product.
- Mention relevant technical contributions only where verified.

**Performance Analytics**
- Describe the product context at a public-safe level.
- Do not invent features, scale, architecture, or business outcomes.
- Use existing verified information where available.

For previous organizations:

**Capgemini / GE Digital**
- Preserve the known industrial plant-inspection application context.
- Associate React, React Redux, and styled-components only with this project context.
- Do not invent responsibilities or outcomes.

**Broadridge / Bridgenet PS**
- Preserve the known organization and product context.
- Do not invent project descriptions, dates, technology stacks, or achievements.

If a date, title, contribution, or metric is unknown, do not fabricate it.

### About

Write a professional summary that communicates:

- Engineering experience.
- Frontend specialization.
- Experience improving existing systems.
- Feature ownership.
- Code quality and testing practices.
- Approach to maintainable frontend development.

Keep it natural and human rather than sounding like a résumé keyword collection.

### Technical Skills

Organize skills into meaningful categories.

Only include technologies supported by known professional experience or the existing portfolio implementation.

Avoid proficiency ratings such as expert, advanced, or intermediate unless explicitly verified.

### Personal Projects

The existing project entries are templates.

Do not invent personal projects.

Remove fake project content and fake links. If no genuine personal projects are available, make the smallest necessary adjustment to prevent the section from presenting empty or misleading content.

Professional work must remain distinguishable from personal projects.

### Contact

Remove all fake email, GitHub, and LinkedIn URLs.

Use only genuine links already available in the repository or explicitly confirmed by the owner.

Do not invent URLs.

## 4. Missing information handling

Some details remain unconfirmed:

- Dassault joining year.
- Exact previous employment dates.
- Exact previous job titles.
- Current public location preference.
- Real email address.
- GitHub and LinkedIn URLs.
- Project-specific technical details and outcomes.
- Quantifiable performance or delivery metrics.

Do not block the entire implementation because of these missing details.

Instead:
- Omit information that cannot be verified.
- Preserve existing data structures where practical.
- Avoid displaying template placeholders.
- Report missing information separately for owner review.

## 5. Implementation restrictions

- Inspect existing data types before modifying them.
- Prefer changes to content/data modules.
- Do not redesign components.
- Do not change the visual theme.
- Do not install dependencies.
- Do not introduce new frameworks.
- Do not add unsupported metrics.
- Do not create fictional case studies.
- Avoid unrelated refactoring.
- Do not remove existing keyboard-navigation behavior.

## 6. Files to inspect

Start with:

- src/data/profile.ts
- src/data/experience.ts
- src/data/personalProjects.ts
- src/types/portfolio.ts
- src/components/Intro.tsx
- src/components/ServiceHistory.tsx
- src/components/ProjectList.tsx
- src/components/About.tsx
- src/components/Contact.tsx

Inspect other files only when necessary.

## 7. Acceptance criteria

1. No fake professional contact URLs remain.
2. No fictional personal projects remain.
3. Hero communicates Senior/Lead frontend positioning.
4. Dassault Systèmes is correctly represented.
5. Protocol Optimisation and Performance Analytics are correctly identified as Dassault product areas.
6. Scenario Comparison is represented only as a Protocol Optimisation feature.
7. Previous employers are represented without invented achievements.
8. No unsupported leadership or architecture claims are introduced.
9. Existing visual identity remains unchanged.
10. No unrelated application behavior is broken.

## 8. Final report

After implementation, provide:

- Summary of content changes.
- Files modified.
- Important copy decisions.
- Missing information requiring owner confirmation.
- Any content removed.
- Build/typecheck results if available.
- Potential follow-up tasks.

Do not proceed to Task 3.

Wait for owner review and approval.