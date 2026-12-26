### Added
- `worlds`: a chart that every maker of a finite land reads and writes: height, slope, how far sea, rivers and lakes are, who has claimed what. `chart.find(Wish { radius: 40.0, water: Span { hi: 60.0 }, far: [("village", 150.0)] })` gives a place, or says which part of the wish to loosen.
- `worlds.Chart.road`: the cheapest way that nowhere climbs more than it may, with bridges over rivers; refused in words, with the place and the field to change.
- `worlds.Chart.town` and `town.Recipe.build_on`: villages on land that others have shaped. They keep off water, steep ground and what is taken, and bridge the river that is there. `Recipe.build` gives the same villages as before.
- `worlds.lid`: the land as it was, over a pit with rooms in it.
- `terrain`: `mountains x= z= reach= long= angle=` puts one massif where you want it; `flatten over=1` makes a dry pad beside a river without filling its bed.
- `terrain.Map.left_out` and `Recipe.doubts` say when `rivers` give none, and which `catchment` would.
- `town.Town.plots`: the ground of each house.
