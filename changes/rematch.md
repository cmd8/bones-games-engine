### Fixed
- `net`: in the second match of a room whose host decides (`Server`, `Client`) guests could hardly steer. What they had said last in the match before was still there, and their first inputs of the new one passed for old: of about 200 the host heard 6. A match now begins without them.
- In a browser a guest who came into a match by the host's press got no mouse until they clicked. Any key but Escape asks for it again.

### Known limits
- `net`: a host who begins the next match in the very moment the last one ends, sooner than word of it reaches a guest, still misses most of what that guest does in it. Show a result or a countdown of a second between matches.
