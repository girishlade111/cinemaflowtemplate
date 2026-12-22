# Accessibility Report

Target: WCAG 2.2 AA practices. Verified with `@axe-core/playwright` (`wcag2a`, `wcag2aa` tags).

## Axe Results (Post-Fix Pass)

- `/`: 0 violations (0 serious/critical). Fixed earlier `Reveal.tsx` `opacity: 0.01` contrast artifact by keeping base visibility at `1` and animating subtle vertical motion only.
- `/work`: 0 violations (0 serious/critical).
- `/about`: 0 violations (0 serious/critical). Fixed earlier `scrollable-region-focusable` violation by adding `tabIndex={0}` to the horizontal `BTSGallery` container.
- `/journal`: 0 violations (0 serious/critical).
- `/contact`: 0 violations (0 serious/critical).
- `/style-guide`: 0 violations (0 serious/critical).

## Manual Scope Limitations

- Automated Axe checks do not guarantee full WCAG compliance across every assistive technology. VoiceOver on physical iOS hardware and screen-reader speech announcements across NVDA/JAWS were not tested in this headless Windows environment.
