---
name: git-work
description: Git - commit, branch, merge conflicts, undo. Use before committing or when something went wrong in the history.
---
# Careful git

## Steps for a commit
1. `git status` and `git diff`: read what changed and which branch you are on.
2. Commit only when the user asks.
3. Add by name, not everything.
4. `git diff --staged`: no passwords, keys, large or built files.
5. Message: what changes, up to 70 characters; a second `-m` says why.

## Example
```sh
git switch -c fix-login
git add src/login.js
git diff --staged
git commit -m "Keep the address after a wrong password" -m "The form was rebuilt and lost the field."
```

## Merge conflict
1. `git status` lists the files.
2. In each file the part between `<<<<<<<` and `=======` is yours, between `=======` and `>>>>>>>` theirs. Write what both meant and delete the three marks.
3. Run the tests, `git add <file>`, then `git commit` (in a rebase: `git rebase --continue`).
4. To give up: `git merge --abort` or `git rebase --abort`.

## Undo
| Wish | Command |
|---|---|
| Unstage a file | `git restore --staged file` |
| Reverse an old commit safely | `git revert <hash>` |
| Undo the last commit, keep the changes (not pushed) | `git reset --soft HEAD~1` |
| Change the last message (not pushed) | `git commit --amend -m "..."` |
| Find a lost commit | `git reflog`, then `git branch saved <hash>` |
| Put changes aside | `git stash`, later `git stash pop` |

## Mistakes
| Mistake | Right way |
|---|---|
| `git add .` with build folders | Name files; add a `.gitignore` |
| `git commit` without `-m` waits in an editor | Give `-m` |
| `git rebase -i` or `git add -p` | They wait for a person: do not use them |
| `reset --hard`, `clean`, `restore file`, `push --force` | They lose work: ask the user first |

## Check
- [ ] `git status` shows what you expected
