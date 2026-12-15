$env:GIT_TERMINAL_PROMPT = '0'
git config http.postBuffer 524288000
git config http.version HTTP/1.1
git config http.lowSpeedLimit 1000
git config http.lowSpeedTime 60

$list = git rev-list --reverse HEAD
$start = 20
"=== start at commit $($start + 1) of $($list.Count) ===" | Out-File -Append push2.log

for ($i = $start; $i -lt $list.Count; $i++) {
    $sha = $list[$i]
    $ok = $false
    for ($try = 1; $try -le 4 -and -not $ok; $try++) {
        git push origin "${sha}:refs/heads/main" *>> push2.log
        if ($LASTEXITCODE -eq 0) { $ok = $true }
        else { "  retry $try for commit $($i + 1)" | Out-File -Append push2.log; Start-Sleep -Seconds 2 }
    }
    if ($ok) { "OK $($i + 1)/$($list.Count) $sha" | Out-File -Append push2.log }
    else { "FAIL $($i + 1)/$($list.Count) $sha" | Out-File -Append push2.log; break }
}

"done" | Out-File -Append push2.log
