# Git Upload & Execution Policy

## Core Guidelines
- When the user asks for prompts, instructions, or commands to upload files to Git / GitHub:
  - **DO NOT** execute `git init`, `git add`, `git commit`, `git remote`, or `git push` on behalf of the user.
  - **DO** provide the ready-to-run terminal commands clearly formatted for the user to copy and run themselves.
  - Present both **Git Bash** (`/c/...`) and **PowerShell** formats.
  - Maintain the clean, step-by-step block structure:
    1. `cd "<path>"`
    2. `git init`
    3. `git add .`
    4. `git commit -m "Initial commit for Lovable"`
    5. `git branch -M main`
    6. `git remote add origin <url>`
    7. `git push -u origin main`
