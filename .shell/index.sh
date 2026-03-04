#!/bin/bash

# ─────────────────────────────────────────────────────
# Shell Aliases & Shortcuts
# ─────────────────────────────────────────────────────
# Source this file in your shell to enable all aliases:
#   source .shell/index.sh
#
# For codespaces, add to ~/.bash_aliases:
#   source /workspaces/<repo>/.shell/index.sh
# ─────────────────────────────────────────────────────

SHELL_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"

# Remove disliked default aliases
unalias ls 2>/dev/null    # dislike the colors
unalias grep 2>/dev/null  # dislike the colors, starts with g

# ── Source sub-files ─────────────────────────────────

source "$SHELL_DIR/git.sh"
source "$SHELL_DIR/npm.sh"
source "$SHELL_DIR/nvm.sh"
source "$SHELL_DIR/linux.sh"
source "$SHELL_DIR/search.sh"
source "$SHELL_DIR/vercel.sh"
source "$SHELL_DIR/navigation.sh"
