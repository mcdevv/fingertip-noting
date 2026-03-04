#!/bin/bash

# ── Git shortcuts ────────────────────────────────────

alias gs='git status'
alias gd='git diff'
alias gds='git diff --staged'
alias gl='git log --oneline -20'
alias gla='git log --oneline --all --graph -20'
alias ga='git add'
alias gaa='git add -A'
alias gc='git commit'
alias gcm='git commit -m'
alias gp='git push'
alias gpull='git pull'
alias gco='git checkout'
alias gb='git branch'
alias gbd='git branch -d'

# ── Git verbose ──────────────────────────────────────

alias gitStatus='git status'
alias gitDiff='git diff'
alias gitDiffStaged='git diff --staged'
alias gitLog='git log --oneline -20'
alias gitLogAll='git log --oneline --all --graph -20'
alias gitAdd='git add'
alias gitAddAll='git add -A'
alias gitCommit='git commit'
alias gitCommitMessage='git commit -m'
alias gitPush='git push'
alias gitPull='git pull'
alias gitCheckout='git checkout'
alias gitBranch='git branch'
alias gitBranchDelete='git branch -d'
alias gitAliases='alias | egrep "^alias g"'
alias gitCommitAmend='git commit --amend -m'
alias gitRemotesList='git remote -v'
alias gitBranchesListByDate="git for-each-ref --sort=committerdate refs/heads/ --format='%(committerdate:short) %(refname:short)'"
alias gitPullNoRebase='git pull --no-rebase'
alias gitPullRebase='git pull --rebase'
