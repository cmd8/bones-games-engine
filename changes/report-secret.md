### Fixed
- **The report of the measuring panel (Ctrl+Alt+C) keeps the page's secrets to itself.** Where a script held the page up, the report told the script's whole address, and for the page's own script that is the page's, with a `BONES_TOKEN` or an invitation in it. What stands behind `?` is left out now. 0.7.0 had it, too: look through reports that you have shown to others.
