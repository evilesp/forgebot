---
name: python-scripts
description: Python scripts for files and chores - rename, sort, convert, count. Use when a task is repeated or touches many files.
---
# Python scripts that are safe to run

## Steps
1. Say what it reads and what it changes.
2. Use only the standard library if it can do the job.
3. Take the folder as an argument.
4. Renaming, moving and deleting are a dry run unless `--apply` is given.
5. Run it dry, show the output to the user, then run with `--apply`.

## Example: put the date before photo names
```python
import argparse
from datetime import datetime
from pathlib import Path

p = argparse.ArgumentParser(description="Put the date before the name of photos.")
p.add_argument("folder", type=Path)
p.add_argument("--apply", action="store_true", help="really rename")
a = p.parse_args()
if not a.folder.is_dir():
    raise SystemExit(f"No such folder: {a.folder}")

count = 0
for file in sorted(a.folder.iterdir()):
    if file.suffix.lower() not in {".jpg", ".jpeg", ".png"}:
        continue
    day = datetime.fromtimestamp(file.stat().st_mtime).strftime("%Y-%m-%d")
    target = file.with_name(f"{day} {file.name}")
    if file.name.startswith(day) or target.exists():
        continue
    print(f"{file.name} -> {target.name}")
    if a.apply:
        file.rename(target)
    count += 1
print(f"{count} files" + ("" if a.apply else " (dry run, add --apply)"))
```
Run: `python3 photos.py "My Photos"`, then add `--apply`.

## Mistakes
| Mistake | Right way |
|---|---|
| Path written into the code | An argument |
| `glob("*.jpg")` misses `.JPG` | Compare `suffix.lower()` |
| `rename` over an existing file | Check `target.exists()` |
| `open(path)` without encoding | `encoding="utf-8"` |
| `except: pass` | Catch one named error and say what happened |
| Request without `timeout` | Always give one |
| `pip install` into the system | `python3 -m venv .venv` first, and say what you install |

## Check
- [ ] Tried on a copy or in dry run
- [ ] Running it twice does no harm
