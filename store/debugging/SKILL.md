---
name: debugging
description: Finding the cause of an error - something crashes, gives a wrong result, is slow or fails only sometimes. Load when the first obvious fix did not help.
---
# Finding the cause

The aim is to know the cause, not to make the message go away.

1. **Reproduce.** Find the shortest command or steps that show the error every time. Write down what you expected and what happened. If it cannot be repeated, collect more: time, input, version, log.
2. **Read** the whole message, and the first error rather than the last. Open the exact line it names.
3. **Ask what changed:** git log, git diff, versions, settings, data.
4. **One guess at a time.** Write it as "I think X, because Y; if so, then Z will show it". Then look at Z: print the value, call the function alone, halve the input, halve the history (`git bisect`).
5. **Follow the wrong value back** to where it first becomes wrong. The place where it crashes is often only where it is noticed.
6. **Fix the cause,** as small as possible. Look for the same mistake elsewhere.
7. **Prove it:** the steps from 1 now work, a test fails without the fix and passes with it, and the other tests still pass.

Warning signs that you are guessing: the third change without a new finding; a `try` around the problem; a longer waiting time; "it should work now" without having run it. Then stop, take back your changes and go to step 4.

- **Fails only sometimes:** order, time, shared state, missing await, random numbers, time zone. Run it 50 times in a loop and count.
- **Slow:** measure first. Look for work inside loops, one request for each row, missing index, the same thing computed again and again.
- **Works here, not there:** compare versions, environment variables, paths, upper and lower case in file names, line endings, rights.

At the end tell the user in plain words: what was wrong, why, what you changed, how you checked it.
