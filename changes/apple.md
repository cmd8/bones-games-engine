### Faster
- `sky`: the air volume keeps no account of fog until a game first has some. That is a third of its work: 0.16 ms a picture on a plain M4. The picture is the same. Games need no change; fog that comes while a game runs in a browser may show a few pictures later, as rain does.
- `ui`: the blur behind glass works only where glass is, and a little around it. With the three panels of `show_players` it costs a seventh of what it did, 0.12 ms a picture less on a plain M4 in a browser. What the panels show is the same to the last bit. Games need no change.
