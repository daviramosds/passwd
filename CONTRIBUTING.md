# Contributing to Password Manager

First off, thank you for considering contributing to Password Manager! 🎉

## 📋 Table of Contents

- [Code of Conduct](#code-of-conduct)
- [How Can I Contribute?](#how-can-i-contribute)
- [Development Setup](#development-setup)
- [Pull Request Process](#pull-request-process)
- [Coding Standards](#coding-standards)
- [Commit Message Guidelines](#commit-message-guidelines)

## Code of Conduct

This project and everyone participating in it are governed by our commitment to providing a welcoming and inspiring community for all. Please be respectful and constructive in your interactions.

## How Can I Contribute?

### 🐛 Reporting Bugs

Before creating bug reports, please check existing issues to avoid duplicates. When creating a bug report, include:

- **Clear title and description**
- **Steps to reproduce** the issue
- **Expected vs actual behavior**
- **Screenshots** if applicable
- **Environment details** (OS, Node version, browser, etc.)

### 💡 Suggesting Enhancements

Enhancement suggestions are tracked as GitHub issues. When creating an enhancement suggestion, include:

- **Clear title and description**
- **Use case** - why would this be useful?
- **Possible implementation** if you have ideas

### 🔧 Pull Requests

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## Development Setup

### Prerequisites

- Node.js 20+
- pnpm
- Docker Desktop
- Git

### Setup Steps

1. **Clone your fork**
   ```bash
   git clone https://github.com/your-username/passwd.git
   cd passwd
   ```

2. **Start the database**
   ```bash
   docker-compose up -d
   ```

3. **Setup Backend**
   ```bash
   cd api
   pnpm install
   cp .env.example .env
   # Edit .env with your configuration
   pnpm db:generate
   pnpm db:push
   pnpm dev
   ```

4. **Setup Frontend**
   ```bash
   cd web
   pnpm install
   pnpm dev
   ```

## Pull Request Process

1. **Update documentation** if you're changing functionality
2. **Add tests** if applicable
3. **Update the README.md** with details of changes if needed
4. **Follow the coding standards** outlined below
5. **Ensure all checks pass** before requesting review
6. **Link related issues** in the PR description

## Coding Standards

### TypeScript

- Use **TypeScript** for all new code
- Enable strict mode
- Avoid `any` types - use proper typing
- Use meaningful variable and function names

### Code Style

- **Indentation**: 2 spaces
- **Quotes**: Single quotes for strings
- **Semicolons**: Yes
- **Trailing commas**: Yes for multiline

### File Organization

- Keep files focused and under 300 lines when possible
- Use meaningful file and folder names
- Follow the existing project structure

### Frontend (React)

```typescript
// ✅ Good
interface Props {
  title: string;
  onSave: (data: FormData) => void;
}

export function MyComponent({ title, onSave }: Props) {
  // Component logic
}

// ❌ Avoid
export function MyComponent(props: any) {
  // Component logic
}
```

### Backend (Express)

```typescript
// ✅ Good
export async function createPassword(
  req: AuthRequest,
  res: Response,
  next: NextFunction
): Promise<void> {
  try {
    // Logic here
  } catch (error) {
    next(error);
  }
}

// ❌ Avoid
export async function createPassword(req: any, res: any) {
  // Logic here
}
```

## Commit Message Guidelines

We follow the [Conventional Commits](https://www.conventionalcommits.org/) specification.

### Format

```
<type>(<scope>): <subject>

<body>

<footer>
```

### Types

- **feat**: New feature
- **fix**: Bug fix
- **docs**: Documentation changes
- **style**: Code style changes (formatting, etc.)
- **refactor**: Code refactoring
- **test**: Adding or updating tests
- **chore**: Maintenance tasks

### Examples

```bash
feat(auth): add password reset functionality

- Add forgot password endpoint
- Implement email sending
- Add reset token validation

Closes #123
```

```bash
fix(api): correct encryption key validation

The encryption key must be exactly 32 characters.
Added validation to ensure this requirement.

Fixes #456
```

```bash
docs(readme): update setup instructions

Added troubleshooting section for common Docker issues.
```

## Testing

### Before Submitting

- [ ] Code builds without errors
- [ ] All existing tests pass
- [ ] New tests added for new features
- [ ] Manual testing completed
- [ ] No console errors or warnings

### Running Tests

```bash
# Backend tests (when implemented)
cd api
pnpm test

# Frontend tests (when implemented)
cd web
pnpm test
```

## Security

If you discover a security vulnerability, please email the maintainers directly instead of opening a public issue. Security issues should be handled privately.

## Questions?

Feel free to open an issue with the `question` label if you need help or clarification on anything.

---

**Thank you for contributing!** 🙏

Every contribution, no matter how small, is valuable and appreciated.
