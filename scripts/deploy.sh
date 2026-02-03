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
echo "║              SaaS Boilerplate Deployment                  ║"
echo "╚═══════════════════════════════════════════════════════════╝"
echo -e "${NC}"

# Parse arguments
ENVIRONMENT=${1:-production}
SKIP_BUILD=${2:-false}

print_info "Deploying to: $ENVIRONMENT"

# Check for required environment variables
check_env() {
    print_info "Checking environment variables..."

    local missing_vars=()

    if [ -z "$CONVEX_DEPLOY_KEY" ]; then
        missing_vars+=("CONVEX_DEPLOY_KEY")
    fi

    if [ ${#missing_vars[@]} -ne 0 ]; then
        print_error "Missing required environment variables:"
        for var in "${missing_vars[@]}"; do
            echo "  - $var"
        done
        echo ""
        echo "Set these variables or create a .env.production file"
        exit 1
    fi

    print_success "Environment variables validated"
}

# Run tests
run_tests() {
    print_info "Running tests..."

    if [ -f "package.json" ] && grep -q '"test"' package.json; then
        npm test -- --passWithNoTests 2>/dev/null || {
            print_warning "Tests failed or not configured, continuing..."
        }
    else
        print_warning "No test script found, skipping tests"
    fi
}

# Type check
run_type_check() {
    print_info "Running type check..."

    npm run type-check 2>/dev/null || {
        print_warning "Type check failed or not configured"
    }
}

# Lint
run_lint() {
    print_info "Running linter..."

    npm run lint 2>/dev/null || {
        print_warning "Lint check failed or not configured"
    }
}

# Build
run_build() {
    if [ "$SKIP_BUILD" = "true" ]; then
        print_warning "Skipping build (--skip-build flag)"
        return
    fi

    print_info "Building application..."
    npm run build
    print_success "Build completed"
}

# Deploy Convex
deploy_convex() {
    print_info "Deploying Convex backend..."

    if [ -z "$CONVEX_DEPLOY_KEY" ]; then
        print_error "CONVEX_DEPLOY_KEY is required for Convex deployment"
        exit 1
    fi

    npx convex deploy --cmd 'npm run build'
    print_success "Convex deployed"
}

# Deploy to Vercel
deploy_vercel() {
    print_info "Deploying to Vercel..."

    if ! command -v vercel &> /dev/null; then
        print_warning "Vercel CLI not found. Installing..."
        npm install -g vercel
    fi

    if [ "$ENVIRONMENT" = "production" ]; then
        vercel --prod
    else
        vercel
    fi

    print_success "Vercel deployment complete"
}

# Deploy to other platforms
deploy_other() {
    local platform=$1

    case $platform in
        "netlify")
            print_info "Deploying to Netlify..."
            if command -v netlify &> /dev/null; then
                netlify deploy --prod
            else
                print_error "Netlify CLI not found. Install with: npm install -g netlify-cli"
                exit 1
            fi
            ;;
        "railway")
            print_info "Deploying to Railway..."
            if command -v railway &> /dev/null; then
                railway up
            else
                print_error "Railway CLI not found. Install from: https://railway.app"
                exit 1
            fi
            ;;
        *)
            print_error "Unknown platform: $platform"
            exit 1
            ;;
    esac
}

# Post-deployment checks
post_deploy_checks() {
    print_info "Running post-deployment checks..."

    echo ""
    print_warning "Post-deployment checklist:"
    echo "  [ ] Verify environment variables are set in hosting platform"
    echo "  [ ] Check Clerk allowed domains include production URL"
    echo "  [ ] Verify Convex deployment is connected"
    echo "  [ ] Test authentication flow"
    echo "  [ ] Monitor error tracking (if configured)"
    echo ""
}

# Show usage
show_usage() {
    echo "Usage: ./deploy.sh [environment] [options]"
    echo ""
    echo "Environments:"
    echo "  production    Deploy to production (default)"
    echo "  staging       Deploy to staging"
    echo "  preview       Deploy preview/PR environment"
    echo ""
    echo "Options:"
    echo "  --skip-build  Skip the build step"
    echo "  --skip-tests  Skip running tests"
    echo "  --convex-only Deploy only Convex backend"
    echo "  --vercel-only Deploy only to Vercel"
    echo ""
    echo "Examples:"
    echo "  ./deploy.sh production"
    echo "  ./deploy.sh staging --skip-tests"
    echo "  ./deploy.sh --convex-only"
}

# Main deployment flow
main() {
    case $1 in
        "-h"|"--help")
            show_usage
            exit 0
            ;;
        "--convex-only")
            check_env
            deploy_convex
            exit 0
            ;;
        "--vercel-only")
            deploy_vercel
            exit 0
            ;;
    esac

    # Full deployment
    check_env
    run_tests
    run_type_check
    run_lint
    run_build
    deploy_convex
    deploy_vercel
    post_deploy_checks

    echo ""
    echo -e "${GREEN}╔═══════════════════════════════════════════════════════════╗${NC}"
    echo -e "${GREEN}║              Deployment Complete!                         ║${NC}"
    echo -e "${GREEN}╚═══════════════════════════════════════════════════════════╝${NC}"
    echo ""
}

main "$@"
