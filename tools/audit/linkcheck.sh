#!/bin/sh
# Requests every source link once with a browser user agent. Usage: tools/audit/linkcheck.sh urls.txt > result.txt
# urls.txt is the file written by `node tools/audit/validate.js --urls urls.txt` (where<TAB>url). Output: code<TAB>where<TAB>url
# 40 requests run at a time; one slow site no longer holds up the rest. Each address is requested once however often it is cited.
CHECK='c=$(curl -s -o /dev/null -L --connect-timeout 8 --max-time 20 -A "Mozilla/5.0 (Macintosh; Intel Mac OS X 14_0) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/130 Safari/537.36" -w "%{http_code}" "$2"); printf "%s\t%s\t%s\n" "$c" "$1" "$2"'
grep -v 'web\.archive\.org' "$1" | awk -F'\t' '!seen[$2]++ { printf "%s%c%s%c", $1, 0, $2, 0 }' | xargs -0 -n 2 -P 40 sh -c "$CHECK" check
