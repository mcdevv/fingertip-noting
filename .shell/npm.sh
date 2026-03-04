#!/bin/bash

# ── npm shortcuts ────────────────────────────────────

alias nr='npm run'
alias nd='npm run dev'
alias nb='npm run build'
alias nt='npm test'
alias ni='npm install'

# ── npm verbose ──────────────────────────────────────

alias npmRun='npm run'
alias npmDev='npm run dev'
alias npmBuild='npm run build'
alias npmTest='npm test'
alias npmInstall='npm install'

# list installed packages (top-level only)
alias npmList='npm list --depth=0'
alias npmListGlobal='npm list -g --depth=0'

# list available versions of a package
alias npmShowVersions='npm show package-name versions'
alias npmShowNextVersions='npm show next versions | grep -v canary'

# update / info
alias npmUpdate='npm update package-name'
alias npmInfo='npm info package-name'

# list executables from a package
alias npmListExecutables='npx npm-which package-name'
