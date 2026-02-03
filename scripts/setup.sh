#!/bin/bash

set -e

# Colors for output
RED='\033[0;31m'
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
BLUE='\033[0;34m'
NC='\033[0m' # No Color

# Print colored output
print_info() { echo -e "${BLUE}[INFO]${NC} $1"; }
print_success() { echo -e "${GREEN}[SUCCESS]${NC} $1"; }
print_warning() { echo -e "${YELLOW}[WARNING]${NC} $1"; }
print_error() { echo -e "${RED}[ERROR]${NC} $1"; }

# Banner
echo -e "${BLUE}"
echo "╔═══════════════════════════════════════════════════════════╗"
echo "║           SaaS Boilerplate Setup Script                   ║"
echo "║     Next.js + Convex + Clerk + Tailwind + Shadcn          ║"
echo "╚═══════════════════════════════════════════════════════════╝"
echo -e "${NC}"

# Check if project name is provided
if [ -z "$1" ]; then
    read -p "Enter project name: " PROJECT_NAME
else
    PROJECT_NAME=$1
fi

if [ -z "$PROJECT_NAME" ]; then
    print_error "Project name is required"
    exit 1
fi

print_info "Creating project: $PROJECT_NAME"

# Check for required tools
check_requirements() {
    print_info "Checking requirements..."

    if ! command -v node &> /dev/null; then
        print_error "Node.js is not installed. Please install Node.js 18+ first."
        exit 1
    fi

    NODE_VERSION=$(node -v | cut -d'v' -f2 | cut -d'.' -f1)
    if [ "$NODE_VERSION" -lt 18 ]; then
        print_error "Node.js 18+ is required. Current version: $(node -v)"
        exit 1
    fi

    if ! command -v npm &> /dev/null; then
        print_error "npm is not installed."
        exit 1
    fi

    print_success "All requirements met (Node.js $(node -v))"
}

# Create Next.js app
create_nextjs_app() {
    print_info "Creating Next.js application..."
    npx create-next-app@latest "$PROJECT_NAME" \
        --typescript \
        --tailwind \
        --eslint \
        --app \
        --src-dir \
        --import-alias "@/*" \
        --use-npm \
        --no-turbo

    print_success "Next.js app created"
}

# Install dependencies
install_dependencies() {
    print_info "Installing dependencies..."
    cd "$PROJECT_NAME"

    # Core dependencies
    npm install convex @clerk/nextjs @clerk/clerk-react

    # UI dependencies
    npm install class-variance-authority clsx tailwind-merge lucide-react
    npm install @radix-ui/react-slot @radix-ui/react-dialog @radix-ui/react-dropdown-menu
    npm install @radix-ui/react-avatar @radix-ui/react-separator @radix-ui/react-tooltip

    # Dev dependencies
    npm install -D @types/node

    print_success "Dependencies installed"
}

# Initialize Shadcn UI
init_shadcn() {
    print_info "Initializing Shadcn UI..."

    # Create components.json for Shadcn
    cat > components.json << 'EOF'
{
  "$schema": "https://ui.shadcn.com/schema.json",
  "style": "default",
  "rsc": true,
  "tsx": true,
  "tailwind": {
    "config": "tailwind.config.ts",
    "css": "src/app/globals.css",
    "baseColor": "slate",
    "cssVariables": true,
    "prefix": ""
  },
  "aliases": {
    "components": "@/components",
    "utils": "@/lib/utils",
    "ui": "@/components/ui",
    "lib": "@/lib",
    "hooks": "@/hooks"
  }
}
EOF

    # Add common Shadcn components
    npx shadcn@latest add button card input label --yes 2>/dev/null || true

    print_success "Shadcn UI initialized"
}

# Create directory structure
create_structure() {
    print_info "Creating directory structure..."

    mkdir -p src/app/\(auth\)/{sign-in,sign-up}/[[...sign-in]]
    mkdir -p src/app/\(auth\)/sign-up/[[...sign-up]]
    mkdir -p src/app/\(dashboard\)/{dashboard,settings}
    mkdir -p src/app/api/{webhooks/clerk,health}
    mkdir -p src/components/{ui,auth,dashboard,landing}
    mkdir -p src/lib
    mkdir -p src/hooks
    mkdir -p convex/{functions,schema}
    mkdir -p config
    mkdir -p scripts
    mkdir -p public

    print_success "Directory structure created"
}

# Copy template files
copy_templates() {
    print_info "Setting up template files..."

    SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
    TEMPLATE_DIR="$SCRIPT_DIR/../templates"

    # Check if templates exist (when running from boilerplate repo)
    if [ -d "$TEMPLATE_DIR" ]; then
        cp -r "$TEMPLATE_DIR/auth/"* src/components/auth/ 2>/dev/null || true
        cp -r "$TEMPLATE_DIR/database/"* convex/ 2>/dev/null || true
        cp -r "$TEMPLATE_DIR/dashboard/"* src/components/dashboard/ 2>/dev/null || true
        cp -r "$TEMPLATE_DIR/landing/"* src/components/landing/ 2>/dev/null || true
        print_success "Template files copied"
    else
        print_warning "Template directory not found, skipping template copy"
    fi
}

# Create environment files
create_env_files() {
    print_info "Creating environment files..."

    cat > .env.example << 'EOF'
# ===========================================
# Clerk Authentication
# Get these from: https://dashboard.clerk.com
# ===========================================
NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY=pk_test_...
CLERK_SECRET_KEY=sk_test_...
CLERK_WEBHOOK_SECRET=whsec_...

# Clerk URLs (optional - defaults work for most cases)
NEXT_PUBLIC_CLERK_SIGN_IN_URL=/sign-in
NEXT_PUBLIC_CLERK_SIGN_UP_URL=/sign-up
NEXT_PUBLIC_CLERK_AFTER_SIGN_IN_URL=/dashboard
NEXT_PUBLIC_CLERK_AFTER_SIGN_UP_URL=/dashboard

# ===========================================
# Convex Backend
# Get these from: https://dashboard.convex.dev
# ===========================================
NEXT_PUBLIC_CONVEX_URL=https://your-project.convex.cloud
CONVEX_DEPLOY_KEY=prod:...

# ===========================================
# JWT Configuration (for Clerk + Convex)
# ===========================================
CLERK_ISSUER_URL=https://your-clerk-instance.clerk.accounts.dev

# ===========================================
# Optional: Stripe Payments
# Get these from: https://dashboard.stripe.com
# ===========================================
# STRIPE_SECRET_KEY=sk_test_...
# NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY=pk_test_...
# STRIPE_WEBHOOK_SECRET=whsec_...

# ===========================================
# Optional: Analytics & Monitoring
# ===========================================
# NEXT_PUBLIC_POSTHOG_KEY=phc_...
# NEXT_PUBLIC_POSTHOG_HOST=https://app.posthog.com
# SENTRY_DSN=https://...
EOF

    cat > .env.local << 'EOF'
# Copy values from .env.example and fill in your actual keys
# DO NOT commit this file to version control

NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY=
CLERK_SECRET_KEY=
NEXT_PUBLIC_CONVEX_URL=
EOF

    print_success "Environment files created"
}

# Initialize git
init_git() {
    print_info "Initializing git repository..."

    # Add .env.local to .gitignore if not already there
    if ! grep -q ".env.local" .gitignore 2>/dev/null; then
        echo -e "\n# Environment files\n.env.local\n.env.*.local" >> .gitignore
    fi

    git init 2>/dev/null || true

    print_success "Git repository initialized"
}

# Main setup flow
main() {
    check_requirements
    create_nextjs_app
    install_dependencies
    init_shadcn
    create_structure
    copy_templates
    create_env_files
    init_git

    echo ""
    echo -e "${GREEN}╔═══════════════════════════════════════════════════════════╗${NC}"
    echo -e "${GREEN}║                  Setup Complete!                          ║${NC}"
    echo -e "${GREEN}╚═══════════════════════════════════════════════════════════╝${NC}"
    echo ""
    echo -e "${BLUE}Next steps:${NC}"
    echo ""
    echo "  1. ${YELLOW}Set up Clerk:${NC}"
    echo "     - Go to https://dashboard.clerk.com"
    echo "     - Create a new application"
    echo "     - Copy your API keys to .env.local"
    echo ""
    echo "  2. ${YELLOW}Set up Convex:${NC}"
    echo "     - Run: cd $PROJECT_NAME && npx convex dev"
    echo "     - Create JWT template in Clerk for Convex"
    echo "     - Run: npx convex env set CLERK_ISSUER_URL <your-issuer-url>"
    echo ""
    echo "  3. ${YELLOW}Start development:${NC}"
    echo "     - cd $PROJECT_NAME"
    echo "     - npm run dev"
    echo ""
    echo -e "${GREEN}Happy coding!${NC}"
}

main
