# SaaS Boilerplate

A production-ready SaaS boilerplate built with Next.js 14, Convex, Clerk, and Tailwind CSS.

## Features

- **Authentication**: Clerk integration with social logins, MFA, and user management
- **Real-time Database**: Convex for real-time sync, automatic caching, and type-safe queries
- **Modern UI**: Shadcn/ui components with Tailwind CSS
- **Type Safety**: Full TypeScript support throughout the stack
- **CI/CD Ready**: GitHub Actions workflows for testing and deployment
- **Vercel Optimized**: Zero-config deployment with edge functions

## Tech Stack

- [Next.js 14](https://nextjs.org/) - React framework with App Router
- [Convex](https://convex.dev/) - Real-time backend platform
- [Clerk](https://clerk.com/) - Authentication and user management
- [Tailwind CSS](https://tailwindcss.com/) - Utility-first CSS
- [Shadcn/ui](https://ui.shadcn.com/) - Accessible component library
- [TypeScript](https://www.typescriptlang.org/) - Type safety

## Quick Start

```bash
# Clone the repository
git clone <your-repo-url> my-saas-app
cd my-saas-app

# Install dependencies
npm install

# Set up environment variables
cp .env.example .env.local
# Edit .env.local with your API keys

# Initialize Convex
npx convex dev

# Start development server
npm run dev
```

See [SETUP.md](./SETUP.md) for detailed setup instructions.

## Project Structure

```
├── app/                    # Next.js App Router pages
│   ├── (auth)/            # Authentication pages
│   ├── (dashboard)/       # Protected dashboard pages
│   └── api/               # API routes
├── components/            # React components
│   ├── ui/               # Shadcn/ui components
│   ├── auth/             # Authentication components
│   └── dashboard/        # Dashboard components
├── convex/               # Convex backend
│   ├── functions/        # Convex queries & mutations
│   ├── schema/           # Database schema modules
│   └── schema.ts         # Main schema definition
├── lib/                  # Utility functions
├── templates/            # Reusable component templates
├── config/               # Configuration files
├── scripts/              # Setup and deployment scripts
└── .github/workflows/    # GitHub Actions CI/CD
```

## Scripts

```bash
npm run dev          # Start development server
npm run build        # Build for production
npm run start        # Start production server
npm run lint         # Run ESLint
npm run type-check   # Run TypeScript checks
npm run deploy       # Deploy to production
npm run setup        # Run setup script for new projects
```

## Deployment

### Vercel (Recommended)

1. Push your code to GitHub
2. Import project in [Vercel](https://vercel.com)
3. Add environment variables
4. Deploy

### Manual Deployment

```bash
# Deploy Convex backend
npx convex deploy

# Deploy to Vercel
vercel --prod
```

## Environment Variables

Create a `.env.local` file with:

```bash
# Clerk
NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY=pk_test_...
CLERK_SECRET_KEY=sk_test_...

# Convex
NEXT_PUBLIC_CONVEX_URL=https://...

# Optional
CLERK_WEBHOOK_SECRET=whsec_...
```

## Customization

### Adding Components

```bash
# Add Shadcn components
npx shadcn@latest add button card dialog input
```

### Modifying the Database Schema

Edit `convex/schema.ts` to add or modify tables, then run:

```bash
npx convex dev
```

### Creating New Convex Functions

Add functions in `convex/functions/` following the existing patterns.

## Contributing

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## License

MIT License - feel free to use this for personal or commercial projects.

## Support

- [Documentation](./SETUP.md)
- [Issues](https://github.com/your-username/your-repo/issues)

---

Built with love using Next.js, Convex, and Clerk.
