#!/bin/bash

# ── Linux reference ──────────────────────────────────

# find available executables
alias lFindExecutables='compgen -c | grep'     # <pattern>

# distro / version
alias linuxDistroCheck='cat /etc/*release'
alias ubuntuVersion='lsb_release -a'

# shells
alias shellsList='cat /etc/shells'
alias shellCurrent='echo "$SHELL"'

# list directories recursively
alias listDirsRecursively='ls -R'

# find files sorted by date / size
alias findFilesByDate='find . -printf "%T+ %p\n" | sort'
alias findFilesByDateCurrentDir='find . -maxdepth 1 -printf "%T+ %p\n" | sort'
alias findFilesBySize='find . -type f -exec du -h {} + | sort -r -h | head -20'
alias findCaseInsensitive='find . -iname'      # <pattern>

# network
alias portsListening='lsof -i -P -n | grep LISTEN'
alias ports='lsof -i -P -n | grep LISTEN'

# disk
alias dirSizes='du -sh * | sort -rh | head -20'
alias dsize='du -sh * | sort -rh | head -20'

# misc
alias sleepSeconds='sleep'                     # <seconds>
alias sleep5='sleep 5'
alias reloadAliases='. ~/.bash_aliases'
alias rld='. ~/.bash_aliases'
