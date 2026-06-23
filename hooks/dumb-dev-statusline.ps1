$configDir = if ($env:CLAUDE_CONFIG_DIR) { $env:CLAUDE_CONFIG_DIR } else { Join-Path $HOME ".claude" }
$state = Join-Path $configDir ".metaflora-dumb-dev-active"

if (Test-Path $state) {
  $mode = Get-Content $state -Raw
  Write-Output "[dumb-dev:$($mode.Trim())]"
}

