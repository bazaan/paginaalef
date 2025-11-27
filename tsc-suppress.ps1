$env:PATH = "$env:PATH;./node_modules/.bin"
tsc-silent --project tsconfig.json --suppress "@(2307|6133|7006|2551|2339)"
if ($LASTEXITCODE -eq 0) {
    npm run build:ignore-all
} 