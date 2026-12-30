# Recommend by component

| Recommendation | Basis |
|---|---|
| Adopt | Existing behavior or ordinary configuration meets the need |
| Extend | A reusable core exists. Identify the gap, extension point, and maintenance cost |
| Learn | The approach transfers even though the implementation does not fit |
| Build | A clear requirement blocks the options checked. Define the smallest custom component |

Quick gives a shortlist, possible reuse, and the most important open question. Deep lists each recommendation, evidence, remaining work, and what would change the advice. Compare capabilities in a table when several candidates remain. Leave decisions open when evidence falls short.

## Fictional example — Offline note search

A component indexes text locally. Its example deletes individual documents but leaves it unclear whether stale snippets can still appear.

| Component | Recommendation | Reason and next step |
|---|---|---|
| Index | Consider adopting | Runs locally. Check index size on target devices |
| Update sync | Extend | Reuse change events to map note IDs to indexed documents |
| Stale snippets | Open | Delete a uniquely searchable note offline. Restart and search. If a snippet survives, isolate cache versus index residue before changing either |
