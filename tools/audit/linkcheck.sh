#!/bin/sh
# Requests every source link once with a browser user agent. Usage: tools/audit/linkcheck.sh urls.txt > result.txt
# urls.txt is the file written by `node tools/audit/validate.js --urls urls.txt` (where<TAB>url). Output: code<TAB>where<TAB>url
while IFS="$(printf '\t')" read -r w u; do
  case "$u" in *web.archive.org*) continue;; esac
  ( c=$(curl -s -o /dev/null -L --max-time 25 -A "Mozilla/5.0 (Macintosh; Intel Mac OS X 14_0) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/130 Safari/537.36" -w "%{http_code}" "$u"); printf '%s\t%s\t%s\n' "$c" "$w" "$u" ) &
  n=$((n+1)); [ $((n % 24)) -eq 0 ] && wait
done < "$1"
wait
