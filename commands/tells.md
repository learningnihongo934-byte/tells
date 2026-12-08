---
description: Scan this project (or a path) for AI tells and fix them
argument-hint: "[path] | brief <what you're building>"
---

If the arguments start with "brief", call the `tells_brief` tool with the rest of the arguments as `building`, show the directions, pick the best fit for this project and say why in one line.

Otherwise call the `tells_scan` tool with `path` set to "$ARGUMENTS" (or the project folder if empty). Then fix every finding in the code, keeping the project's chosen direction (or pick one with `tells_brief` if it has none), and scan again until it reports no tells or only tells the user asked for. Finish with a short list of what changed.
