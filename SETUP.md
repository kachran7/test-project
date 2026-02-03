# Quick Setup Guide

This guide will help you get the SaaS boilerplate up and running in minutes.

## Prerequisites

- Node.js 18+ ([download](https://nodejs.org/))
- npm or yarn
- Clerk account ([sign up](https://clerk.com))
- Convex account ([sign up](https://convex.dev))

## 1. Clone & Install

```bash
# Clone the repository
git clone <your-repo-url> my-saas-app
cd my-saas-app

# Install dependencies
npm install
```

## 2. Clerk Setup

### Create a Clerk Application

1. Go to [clerk.com/dashboard](https://dashboard.clerk.com)
2. Click "Create Application"
3. Choose authentication methods (Email, Google, GitHub, etc.)
4. Copy your API keys

### Configure Clerk for Convex

1. In Clerk Dashboard, go to **JWT Templates**
2. Click "New Template" → Select "Convex"
3. Copy the **Issuer URL** (looks like `https://xxx.clerk.accounts.dev`)

### Add Clerk Environment Variables

Create `.env.local` and add:

```bash
NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY=pk_test_...
CLERK_SECRET_KEY=sk_test_...
```

## 3. Convex Setup

### Initialize Convex

```bash
npx convex dev
```

This will:
- Prompt you to log in to Convex
- Create a new project (or link to existing)
- Generate TypeScript types
- Start the development server

### Set Clerk Issuer URL in Convex

```bash
npx convex env set CLERK_ISSUER_URL https://your-clerk-instance.clerk.accounts.dev
```

### Add Convex URL to Environment

After running `npx convex dev`, add to `.env.local`:

```bash
NEXT_PUBLIC_CONVEX_URL=https://your-project.convex.cloud
```

## 4. Set Up Clerk Webhook (Optional)

To sync user data between Clerk and Convex:

1. In Clerk Dashboard, go to **Webhooks**
2. Add endpoint: `https://your-domain.com/api/webhooks/clerk`
3. Select events: `user.created`, `user.updated`, `user.deleted`
4. Copy the signing secret
5. Add to `.env.local`:

```bash
CLERK_WEBHOOK_SECRET=whsec_...
```

## 5. Run the Development Server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to see your app.

## 6. Next Steps

### Customize Your App

1. Update `app/page.tsx` with your landing page content
2. Modify the database schema in `convex/schema.ts`
3. Add your own Convex functions in `convex/functions/`
4. Customize components in `components/`

### Add Shadcn Components

```bash
npx shadcn@latest add button card dialog
```

### Deploy

```bash
# Deploy to Vercel
vercel

# Deploy Convex
npx convex deploy
```

## Environment Variables Reference

| Variable | Description | Required |
|----------|-------------|----------|
| `NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY` | Clerk publishable key | Yes |
| `CLERK_SECRET_KEY` | Clerk secret key | Yes |
| `NEXT_PUBLIC_CONVEX_URL` | Convex deployment URL | Yes |
| `CLERK_WEBHOOK_SECRET` | Clerk webhook signing secret | No |
| `CONVEX_DEPLOY_KEY` | Convex deploy key (for CI/CD) | No |

## Troubleshooting

### "Convex client is not configured"

Make sure `NEXT_PUBLIC_CONVEX_URL` is set in `.env.local` and restart the dev server.

### "Unauthorized" errors with Clerk

1. Verify API keys are correct
2. Check JWT template is configured for Convex
3. Ensure `CLERK_ISSUER_URL` is set in Convex environment

### TypeScript errors in Convex

Run `npx convex dev` to regenerate TypeScript types.

## Resources

- [Next.js Documentation](https://nextjs.org/docs)
- [Convex Documentation](https://docs.convex.dev)
- [Clerk Documentation](https://clerk.com/docs)
- [Shadcn/ui Documentation](https://ui.shadcn.com)
- [Tailwind CSS Documentation](https://tailwindcss.com/docs)
