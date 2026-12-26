### Fixed
- `bones screenshot GAME --web` (and `--at` with several pictures) of a game without `engine/agent` no longer waits two minutes and fails. A page counts the pictures it has shown, and the first frames of a game run ahead of its picture: a game of 60 frames ended at 45 pictures, and the tool waited for the 61st.
