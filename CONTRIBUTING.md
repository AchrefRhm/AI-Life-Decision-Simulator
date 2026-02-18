# Contributing to AI Life Decision Simulator

Thank you for your interest in contributing to the AI Life Decision Simulator! This document provides guidelines and instructions for contributing to the project.

## Table of Contents

- [Code of Conduct](#code-of-conduct)
- [Getting Started](#getting-started)
- [How to Contribute](#how-to-contribute)
- [Development Workflow](#development-workflow)
- [Coding Standards](#coding-standards)
- [Commit Guidelines](#commit-guidelines)
- [Pull Request Process](#pull-request-process)
- [Testing](#testing)
- [Documentation](#documentation)

## Code of Conduct

We are committed to providing a welcoming and inclusive experience for everyone. We expect all contributors to:

- Be respectful and considerate
- Welcome newcomers and help them get started
- Be open to constructive feedback
- Focus on what is best for the community
- Show empathy towards other community members

## Getting Started

### Prerequisites

- Node.js 18 or higher
- npm or yarn
- Git
- A Supabase account (for database features)
- Basic knowledge of React, TypeScript, and Tailwind CSS

### Setting Up Your Development Environment

1. Fork the repository on GitHub
2. Clone your fork locally:
   ```bash
   git clone https://github.com/YOUR_USERNAME/ai-life-decision-simulator.git
   cd ai-life-decision-simulator
   ```

3. Add the upstream repository:
   ```bash
   git remote add upstream https://github.com/ORIGINAL_OWNER/ai-life-decision-simulator.git
   ```

4. Install dependencies:
   ```bash
   npm install
   ```

5. Create a `.env` file with your Supabase credentials:
   ```env
   VITE_SUPABASE_URL=your_supabase_url
   VITE_SUPABASE_ANON_KEY=your_supabase_anon_key
   ```

6. Start the development server:
   ```bash
   npm run dev
   ```

## How to Contribute

There are many ways to contribute to this project:

### Reporting Bugs

If you find a bug, please create an issue with:
- A clear, descriptive title
- Steps to reproduce the issue
- Expected behavior vs. actual behavior
- Screenshots (if applicable)
- Your environment details (browser, OS, etc.)

### Suggesting Enhancements

We welcome feature suggestions! Please create an issue with:
- A clear description of the enhancement
- Why this feature would be useful
- Possible implementation approaches
- Any examples from other projects

### Contributing Code

1. Check the issue tracker for open issues or create a new one
2. Comment on the issue to let others know you're working on it
3. Fork the repository and create a branch
4. Make your changes
5. Submit a pull request

### Improving Documentation

Documentation improvements are always welcome:
- Fix typos or clarify existing docs
- Add examples or tutorials
- Improve API documentation
- Translate documentation to other languages

## Development Workflow

### Creating a Branch

Create a descriptive branch name:
```bash
git checkout -b feature/add-export-functionality
git checkout -b fix/scenario-probability-calculation
git checkout -b docs/improve-readme
```

Branch naming conventions:
- `feature/` - New features
- `fix/` - Bug fixes
- `docs/` - Documentation updates
- `refactor/` - Code refactoring
- `test/` - Adding or updating tests
- `style/` - Code style changes

### Making Changes

1. Write clean, readable code
2. Follow the existing code style
3. Add comments for complex logic
4. Update documentation as needed
5. Test your changes thoroughly

### Keeping Your Fork Updated

```bash
git fetch upstream
git checkout main
git merge upstream/main
```

## Coding Standards

### TypeScript

- Use TypeScript for all new code
- Define interfaces for component props
- Avoid using `any` type
- Use proper type annotations

```typescript
interface MyComponentProps {
  title: string;
  count: number;
  onAction: () => void;
}

export function MyComponent({ title, count, onAction }: MyComponentProps) {
  // component code
}
```

### React Components

- Use functional components with hooks
- Keep components small and focused
- Extract reusable logic into custom hooks
- Use meaningful component and prop names

```typescript
export function DecisionCard({ decision, onEdit }: DecisionCardProps) {
  const [isExpanded, setIsExpanded] = useState(false);

  return (
    <div className="decision-card">
      {/* component JSX */}
    </div>
  );
}
```

### Styling

- Use Tailwind CSS utility classes
- Follow the existing design system
- Ensure responsive design (mobile-first)
- Use semantic color names

```tsx
<button className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors">
  Click Me
</button>
```

### File Organization

```
src/
├── components/       # React components
├── lib/             # Utility functions and libraries
├── types/           # TypeScript type definitions
└── styles/          # Global styles
```

## Commit Guidelines

We follow the [Conventional Commits](https://www.conventionalcommits.org/) specification:

### Commit Message Format

```
<type>(<scope>): <subject>

<body>

<footer>
```

### Types

- `feat`: A new feature
- `fix`: A bug fix
- `docs`: Documentation changes
- `style`: Code style changes (formatting, etc.)
- `refactor`: Code refactoring
- `test`: Adding or updating tests
- `chore`: Maintenance tasks

### Examples

```
feat(scenarios): add export to PDF functionality

- Implemented PDF generation using jsPDF
- Added export button to scenario cards
- Included all scenario details in export

Closes #123
```

```
fix(risk-analysis): correct probability calculation

The average probability was not accounting for weighted scenarios.
Fixed by implementing proper weighted average calculation.

Fixes #456
```

## Pull Request Process

### Before Submitting

1. Ensure your code builds without errors:
   ```bash
   npm run build
   ```

2. Run the linter:
   ```bash
   npm run lint
   ```

3. Test your changes manually

4. Update documentation if needed

### Submitting a Pull Request

1. Push your changes to your fork:
   ```bash
   git push origin feature/your-feature-name
   ```

2. Create a pull request on GitHub

3. Fill out the PR template completely:
   - Description of changes
   - Related issues
   - Testing performed
   - Screenshots (if UI changes)

4. Wait for review and address feedback

### PR Review Process

- At least one maintainer must approve
- All CI checks must pass
- No merge conflicts
- Documentation updated (if needed)

### After Your PR is Merged

1. Delete your feature branch:
   ```bash
   git branch -d feature/your-feature-name
   git push origin --delete feature/your-feature-name
   ```

2. Update your local main branch:
   ```bash
   git checkout main
   git pull upstream main
   ```

## Testing

### Manual Testing

Before submitting a PR, test:
- All affected features work correctly
- No console errors or warnings
- Responsive design on different screen sizes
- Different browsers (Chrome, Firefox, Safari)

### Future: Automated Testing

We plan to add:
- Unit tests with Vitest
- Component tests with React Testing Library
- E2E tests with Playwright

## Documentation

### Code Documentation

- Add JSDoc comments for complex functions
- Document component props with TypeScript interfaces
- Include usage examples for utility functions

```typescript
/**
 * Simulates possible outcomes for a given decision
 * @param decision - The decision to simulate
 * @param config - Simulation configuration options
 * @returns Array of simulated scenarios
 */
export function simulateOutcomes(
  decision: Decision,
  config: SimulationConfig
): Scenario[] {
  // implementation
}
```

### README Updates

Keep the README up to date with:
- New features
- Changed dependencies
- Updated setup instructions
- New configuration options

## Questions?

If you have questions:
- Check existing issues and discussions
- Create a new issue with the "question" label
- Reach out to maintainers

## Recognition

Contributors will be:
- Listed in the project README
- Mentioned in release notes
- Given credit in documentation

Thank you for contributing to AI Life Decision Simulator!
