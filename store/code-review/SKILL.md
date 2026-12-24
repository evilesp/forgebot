---
name: code-review
description: Reviewing code or a change before it is kept - finding real errors, security problems and missing tests, without petty remarks.
---
# Reviewing code

1. Understand what the change is for. Read the description, then the difference, then the whole functions around it and who calls them.
2. Look for, in this order:
   - **Wrong results:** borders (0, 1, empty, last), missing cases, reversed conditions, values that can be missing, errors that are swallowed, things that happen at the same time.
   - **Lost data and security:** input that reaches a command, a query, a path or a page unchecked; missing checks of rights; secrets in code or logs; deleting without a way back.
   - **Broken promises:** changed names, formats or defaults that others rely on.
   - **Tests:** would one fail if this code were wrong?
   - **Simplicity:** something that already exists in the project, code nobody uses.
3. Check every suspicion before you write it down. Follow the path with a concrete input, or run it. Leave out what you cannot support.
4. Do not mention taste, formatting or what a tool checks anyway.

Report for each finding: the file and line; what goes wrong with which input; a suggested fix. Most serious first. Separate "must be fixed" from "could be better". If there is nothing, say so plainly and name what you looked at. Praise is not needed.
