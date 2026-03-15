# Contributing to Fatomate Web

Thank you for your interest in contributing to the Fatomate web dashboard! This guide will help you get started.

## Code of Conduct

We are committed to providing a welcoming and inclusive environment. Please be respectful and constructive in all interactions.

## How to Contribute

### Reporting Issues

Before submitting an issue:

- Check if the issue already exists
- Use the issue template if available
- Provide clear reproduction steps
- Include screenshots or videos if helpful

### Suggesting Features

We welcome feature suggestions! Please:

- Check if the feature has been suggested before
- Explain the use case and benefits
- Provide examples or mockups if possible

### Submitting Pull Requests

1. **Fork and clone** the repository
2. **Create a branch** for your feature/fix
3. **Make your changes** following our guidelines
4. **Test thoroughly** in development
5. **Update documentation** as needed
6. **Submit a PR** with a clear description

## Development Setup

### Prerequisites

- Node.js 18+
- PostgreSQL database
- npm or yarn

### Getting Started

```bash
# Clone your fork
git clone https://github.com/YOUR_USERNAME/automate-facebook-web.git
cd automate-facebook-web

# Install dependencies
npm install

# Set up environment variables
cp .env.example .env
# Edit .env with your configuration

# Run database migrations
npx prisma migrate dev

# Start development server
npm run dev
```

### Environment Variables

```env
DATABASE_URL="postgresql://..."
BETTER_AUTH_SECRET="your-secret"
BETTER_AUTH_URL="http://localhost:3000"
NEXT_PUBLIC_EXTENSION_LINK="..."
```

## Tech Stack

- **Framework:** Next.js 16 (App Router)
- **Language:** TypeScript
- **Styling:** Tailwind CSS
- **Database:** PostgreSQL + Prisma
- **Auth:** Better Auth
- **UI:** Radix UI + Framer Motion

## Coding Standards

### TypeScript

```typescript
// Use proper types
interface Props {
  title: string;
  count: number;
  onAction: () => void;
}

// Avoid any
function processData(data: UserData): Result {
  // ...
}
```

### React Components

```typescript
// Functional components with TypeScript
export function MyComponent({ title, count }: Props) {
  const [state, setState] = useState<string>("");

  return (
    <div>
      <h1>{title}</h1>
      <p>{count}</p>
    </div>
  );
}
```

### Styling

```typescript
// Use Tailwind CSS classes
<div className="flex items-center gap-4 p-6 rounded-lg bg-secondary">
  <Button variant="primary" size="lg">
    Click Me
  </Button>
</div>
```

### File Organization

```
app/
├── (routes)/           # Route groups
│   ├── dashboard/      # Dashboard pages
│   └── auth/           # Auth pages
├── api/                # API routes
└── layout.tsx          # Root layout

components/
├── landing/            # Landing page components
├── dashboard/          # Dashboard components
└── ui/                 # Reusable UI components

lib/
├── auth.ts             # Auth configuration
├── utils.ts            # Utility functions
└── generated/          # Generated code
```

## Commit Guidelines

Use conventional commits:

```
feat: add user profile page
fix: resolve login redirect issue
docs: update API documentation
style: format code with prettier
refactor: simplify auth logic
perf: optimize database queries
test: add unit tests for utils
chore: update dependencies
```

## Testing

### Manual Testing

- Test in multiple browsers (Chrome, Firefox, Safari)
- Verify responsive design on mobile
- Check accessibility with screen readers
- Test all user flows end-to-end

### Before Submitting

- [ ] Code builds without errors
- [ ] No console errors or warnings
- [ ] All features work as expected
- [ ] Responsive design works on mobile
- [ ] Documentation is updated
- [ ] Commit messages follow conventions

## Pull Request Process

1. **Update your fork** with the latest main branch
2. **Create a descriptive PR title** following commit conventions
3. **Fill out the PR template** completely
4. **Link related issues** using keywords (fixes #123)
5. **Request review** from maintainers
6. **Address feedback** promptly and professionally

### PR Description Template

```markdown
## Description

Brief description of changes

## Type of Change

- [ ] Bug fix
- [ ] New feature
- [ ] Breaking change
- [ ] Documentation update

## Testing

How to test these changes

## Screenshots

If applicable

## Checklist

- [ ] Code follows style guidelines
- [ ] Self-review completed
- [ ] Documentation updated
- [ ] No new warnings
```

## Areas for Contribution

### High Priority

- Performance optimization
- Accessibility improvements
- Mobile responsiveness
- Error handling

### Medium Priority

- New dashboard features
- Analytics enhancements
- UI/UX improvements
- API endpoints

### Low Priority

- Code refactoring
- Documentation
- Test coverage
- Internationalization

## Database Changes

When modifying the database schema:

```bash
# Create a migration
npx prisma migrate dev --name descriptive_name

# Generate Prisma client
npx prisma generate

# View database in GUI
npx prisma studio
```

## API Routes

Follow Next.js App Router conventions:

```typescript
// app/api/example/route.ts
import { NextRequest, NextResponse } from "next/server";

export async function GET(request: NextRequest) {
  try {
    // Your logic here
    return NextResponse.json({ success: true });
  } catch (error) {
    return NextResponse.json(
      { error: "Something went wrong" },
      { status: 500 },
    );
  }
}
```

## Questions?

- Open a GitHub Discussion
- Comment on related issues
- Reach out to [@fabwaseem](https://github.com/fabwaseem)

## Recognition

Contributors are recognized in:

- README.md
- Release notes
- Project credits

Thank you for making Fatomate better! 🎉
