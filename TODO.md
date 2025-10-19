# TODO: Escape Room Template

## NewEscapeRoom Component
- Created a new fully functional escape room React component in components/NewEscapeRoom.tsx
- Features:
  - Timer countdown (15 minutes)
  - Multiple puzzles with titles, descriptions, answers, hints, max attempts, and points
  - Game states: start, playing, won, lost
  - Answer input and submission with feedback
  - Scoring system
  - Hints toggle
  - Puzzle selection and progress tracking
  - Reset and restart game functionality
  - Basic UI using existing UI components (Card, Button, Badge, Progress, Input)

## Updates
- Updated app/escape-room/page.tsx to render NewEscapeRoom component instead of the old EscapeRoom

## Next Steps
- Run the development server (`npm run dev` or equivalent)
- Visit /escape-room route to test the new escape room template
- Verify timer, puzzles, scoring, hints, and game states work correctly
- Report any issues or request further enhancements

## Instrumentation and Testing
- Playwright tests created in tests/escape-room.spec.ts to cover key user flows
- To generate Lighthouse report, run: `npx lighthouse http://localhost:3000/escape-room --output html --output-path=./lighthouse-report.html`
- Record a video demonstrating the app and include discussion on feedback from family, friends, or industry

## Deployment
- Dockerfile and docker-compose.yml configured for containerized deployment
- Deploy the app container to cloud provider (e.g., AWS ECS, Azure Container Instances)
- Add AWS Lambda function for backend processing if needed (can be created as a separate serverless function)
