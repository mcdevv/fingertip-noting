#!/bin/bash

# ── nvm reference ────────────────────────────────────
# All nvm commands as aliases for discoverability:
#   alias | grep nvm

alias nvmListAll='nvm list'
alias nvmListLts='nvm ls-remote | grep -i "latest"'
alias nvmSetDefault='nvm alias default'       # <version>
alias nvmInstall='nvm install'                 # <version>
alias nvmInstallLatestLts='nvm install --lts'
alias nvmUse='nvm use'                         # <version>
alias nvmCurrent='nvm current'
alias nvmUninstall='nvm uninstall'             # <version>
alias nvmAlias='nvm alias'                     # <name> <version>
alias nvmUnalias='nvm unalias'                 # <name>
alias nvmRun='nvm run'                         # <version> -- <command>
alias nvmExec='nvm exec'                       # <version> <command>
alias nvmWhich='nvm which'                     # <version>
alias nvmCacheClear='nvm cache clear'
