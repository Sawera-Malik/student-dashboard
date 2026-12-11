# Git setup and submission commands

Run these commands in the VS Code terminal from inside the project folder.

## 1. Configure Git (usually one-time setup)
git config --global user.name "Your Name"
git config --global user.email "your-email@example.com"

## 2. Initialize and inspect the project
git init
git status

## 3. Stage and commit the first version
git add .
git status
git commit -m "Create responsive student management dashboard"

## 4. Add the GitHub repository
Create a PUBLIC empty repository on GitHub named:
student-management-system

Then connect it (replace USERNAME with your GitHub username):
git branch -M main
git remote add origin https://github.com/USERNAME/student-management-system.git

## 5. Push to GitHub
git push -u origin main

## 6. Make later changes with meaningful commits
git status
git add .
git commit -m "Add student search and result filters"
git push

## 7. Check commit history
git log --oneline

## Important
- Do not run `git init` again in an already initialized repository.
- Never share your GitHub password or personal access token.
- If GitHub asks you to authenticate, use the official browser sign-in flow.
- Confirm the repository is Public before submitting its link.
