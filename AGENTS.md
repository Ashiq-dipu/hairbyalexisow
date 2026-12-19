# Global Git Upload & Command Policy

## Git Upload Command Rule
When the user asks for commands, instructions, or prompts to upload files to GitHub / Git:
1. **NEVER run Git upload, init, commit, or push commands automatically via `run_command`.**
2. **Always provide the exact, copy-pasteable terminal commands directly to the user in the response.**
3. **Always format commands in the exact sequence preferred by the user:**

### For Git Bash:
```bash
cd "/c/Users/Ashiq/OneDrive/Desktop/IMN Projects/<ProjectFolder>/<SubFolder>"

git init
git add .
git commit -m "Initial commit for Lovable"
git branch -M main
git remote add origin https://github.com/<username>/<repository>.git
git push -u origin main
```

### For PowerShell / Command Prompt:
```powershell
cd "C:\Users\Ashiq\OneDrive\Desktop\IMN Projects\<ProjectFolder>\<SubFolder>"

git init
git add .
git commit -m "Initial commit for Lovable"
git branch -M main
git remote add origin https://github.com/<username>/<repository>.git
git push -u origin main
```

4. The user executes these Git commands manually in their own terminal.
