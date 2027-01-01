// warm-up helpers
const icon46 = (n, name, from, look, size) => ({ name, from, costumes: [look], x: 206, y: 176 - n * 48, size })
// end of warm-up helpers
export default {
  id: 'L2S46', title: 'Capstone: write the spec', concept: 'A spec that says what the game must have, and a first slice built from it',
  goals: ['I can write a spec with must-haves and nice-to-haves.', 'I can cut ideas until the first version is small enough to finish.', 'I can build a thin slice that shows every must-have working.'],
  hook: 'Two teams start on Monday. Team A begins to code at once. Team B writes ten lines on paper first. Guess which team has a game on Friday.',
  explain: [
    "A **spec** is a short list of what the game will do. Write each line so that you can **test** it: \"the shark follows when it is close\" is good, \"the shark is cool\" is not.",
    "Sort the lines into two lists. A **must-have** is something without which there is no game. A **nice-to-have** can wait. When time is short, you cut from the second list and not from sleep.",
    "Then build a **slice**: a thin piece that goes from the start to the end. One player, one enemy, one goal, one way to win and one way to lose. It looks plain, but you can play it.",
    "Let the spec live inside the project as a list. When a must-have really happens in a test, tick it off. What is not ticked is not finished, no matter how nice it looks."
  ],
  why: 'Film crews, app makers and rocket engineers all work from a spec. It stops arguments, and it tells you when you are done.',
  blocks: ['item () of []', 'replace item () of [] with ()', 'length of []', '[] contains ()?', 'distance to ()', 'if <> then else', 'add () to []'],
  examples: [
    { title: 'A spec as two lists', code: 'when green flag clicked\ndelete all of [must have]\ndelete all of [nice to have]\nadd [Player swims in 4 directions] to [must have]\nadd [Shark hunts when it is near] to [must have]\nadd [Bubbles] to [nice to have]\nadd [Second shark] to [nice to have]', note: 'Every must-have can be answered with yes or no in a test.' },
    { title: 'Tick a line once', code: 'define tick (n)\nif <(item (n) of [done]) = 0> then\n  replace item (n) of [done] with 1\n  change [ticked] by 1\nend', note: 'The if stops the same line from being counted twice.' },
    { title: 'An enemy with two moods', code: 'if <(distance to [Diver]) < 120> then\n  point towards [Diver]\n  move 3 steps\nelse\n  move 1.5 steps\n  if on edge, bounce\nend', note: 'One line in the spec became one if else in the code.' }
  ],
  vocab: ['Spec: a list of what the finished thing must do.', 'Must-have: without it there is no game.', 'Nice-to-have: good, but it can wait.', 'Slice: a thin version that works from start to end.', 'Scope: how much you plan to build.'],
  teach: ['Let the class shout out 15 ideas for one game. Then allow only five. The talk about what stays is the lesson.', 'Take a vague line, "good controls", and turn it into a test: "the diver stops within one second". Do three more together.', 'Draw a cake. A slice has all layers. Building the whole bottom layer first gives you nothing to eat.', 'Play the slice with the list open. Tick only what the class has seen happen.'],
  watch: ['The child starts with the title picture and the music. Ask which must-have that is.', 'A must-have hides three features: "enemies, levels and a shop". Split it into lines.', 'Lines are ticked because the code exists. Tick only what you have seen in a test.'],
  ask: ['What makes a spec line testable? You can answer it with yes or no.', 'What goes into the slice? One player, one danger, one goal, a win and a loss.', 'What do you cut first when time runs out? The nice-to-haves.'],
  support: 'Give a spec with four finished lines and let the child write only the fifth.',
  stretch: 'Take one line from the nice-to-have list, move it to the must-haves, build it and tick it.',
  homework: 'Write the spec for your own game: five must-haves and five nice-to-haves. Bring it to the next session.',
  easy: {
    title: 'The Honest Spec', story: 'Anybody can say that a game is finished. This board does not believe words. It has six must-haves, and each star turns gold only when the running game has really shown it. Can you make all six gold?', how: 'Arrow keys walk. Collect all six coins, mind the drone. Touch a star with the mouse to read its line. Space plays again after the end.',
    backdrops: ['Warehouse Floor'], vars: { state: 'play', coins: 0, hearts: 3, line: 0, 'done count': 0, i: 0, 'pixel column': 2, 'pixel row': 2 },
    lists: { map: ['#########', '#S..o...#', '#.##.##.#', '#o..#..o#', '#.......#', '#.#.#.#.#', '#o..#..o#', '#...o...#', '#########'], 'must have': ['Pixel walks 4 ways', 'Walls stop Pixel', 'Coins are counted', 'The drone is a danger', 'You can win', 'You can play again'], done: [0, 0, 0, 0, 0, 0], ways: [] },
    show: [{ name: 'coins', x: 6, y: 6 }, { name: 'hearts', x: 90, y: 6 }],
    stage: { sounds: ['Fairydust', 'Triumph'], code: `
when green flag clicked
delete all of [done]
delete all of [ways]
set [done count] to 0
repeat (length of [must have])
  add 0 to [done]
end
broadcast [new game]

when I receive [new game]
set [coins] to 0
set [hearts] to 3
set [state] to [play]

define check off (number)
if <(item (number) of [done]) = 0> then
  replace item (number) of [done] with 1
  set [line] to (number)
  start sound [Fairydust]
  broadcast [checked]
  count the done lines
end

define count the done lines :: fast
set [i] to 1
set [done count] to 0
repeat (length of [done])
  change [done count] by (item (i) of [done])
  change [i] by 1
end

when I receive [walked]
if <not <[ways] contains ([direction] of [Pixel]) ?>> then
  add ([direction] of [Pixel]) to [ways]
end
if <(length of [ways]) = 4> then
  check off 1
end

when I receive [bumped]
check off 2

when I receive [coin]
change [coins] by 1
check off 3
if <(coins) = 6> then
  set [state] to [won]
  check off 5
end

when I receive [caught]
change [hearts] by -1
check off 4
if <(hearts) = 0> then
  set [state] to [lost]
end

when [space] key pressed
if <not <(state) = [play]>> then
  broadcast [new game]
  check off 6
end` },
    sprites: [
      { name: 'Wall', from: 'Ground', costumes: ['wall'], x: -220, y: 160, vars: { column: 1, row: 1, id: 0 }, give: `
when green flag clicked
set [id] to 0
hide
build the map

define build the map :: fast
set [row] to 1
repeat (length of [map])
  set [column] to 1
  repeat (length of (item (row) of [map]))
    if <(letter (column) of (item (row) of [map])) = [#]> then
      go to x: (((column) * 40) - 260) y: (200 - ((row) * 40))
      create clone of [myself]
    end
    change [column] by 1
  end
  change [row] by 1
end

when I start as a clone
show` },
      { name: 'Coin', from: 'Gold Coin', x: -60, y: 120, size: 72, vars: { column: 1, row: 1, id: 0 }, give: `
when green flag clicked
set [id] to 0
hide`, code: `
when I receive [new game]
if <(id) = 1> then
  delete this clone
end
lay the coins

define lay the coins :: fast
set [id] to 1
set [row] to 1
repeat (length of [map])
  set [column] to 1
  repeat (length of (item (row) of [map]))
    if <(letter (column) of (item (row) of [map])) = [o]> then
      go to x: (((column) * 40) - 260) y: (200 - ((row) * 40))
      create clone of [myself]
    end
    change [column] by 1
  end
  change [row] by 1
end
set [id] to 0

when I start as a clone
show
wait until <touching [Pixel] ?>
start sound [Coin]
broadcast [coin]
delete this clone` },
      { name: 'Drone', x: 60, y: 0, size: 52, costumes: ['drone-a', 'drone-b'], rot: "don't rotate", vars: { column: 8, way: -1 }, give: `
when I receive [new game]
set [column] to 8
set [way] to -1
go to x: 60 y: 0
repeat until <not <(state) = [play]>>
  if <(letter ((column) + (way)) of (item 5 of [map])) = [#]> then
    set [way] to (0 - (way))
  end
  change [column] by (way)
  next costume
  glide 0.28 secs to x: (((column) * 40) - 260) y: 0
end` },
      { name: 'Pixel', from: 'Pixel Map', x: -180, y: 120, size: 70, costumes: ['down-1', 'up-1', 'side-1'], rot: 'left-right', vars: { tile: '' }, sounds: ['Bonk'], code: `
when I receive [new game]
go home
say []
repeat until <not <(state) = [play]>>
  if <key [right arrow] pressed?> then
    walk 90 1 0
  end
  if <key [left arrow] pressed?> then
    walk -90 -1 0
  end
  if <key [up arrow] pressed?> then
    walk 0 0 -1
  end
  if <key [down arrow] pressed?> then
    walk 180 0 1
  end
  if <touching [Drone] ?> then
    start sound [Bonk]
    broadcast [caught]
    go home
  end
end
switch costume to [down-1]
say (join (join [You ] (state)) [! Space plays again.])

define go home
set [pixel column] to 2
set [pixel row] to 2
go to x: -180 y: 120

define walk (heading) (right) (down)
point in direction (heading)
switch costume to [side-1]
if <(heading) = 0> then
  switch costume to [up-1]
end
if <(heading) = 180> then
  switch costume to [down-1]
end
set [tile] to (letter ((pixel column) + (right)) of (item ((pixel row) + (down)) of [map]))
if <(tile) = [#]> then
  broadcast [bumped]
else
  change [pixel column] by (right)
  change [pixel row] by (down)
  glide 0.13 secs to x: (((pixel column) * 40) - 260) y: (200 - ((pixel row) * 40))
  broadcast [walked]
end` },
      { name: 'Board', from: 'Text Card', costumes: ['light'], x: 184, y: 0, dir: 0, size: 134 },
      icon46(1, 'Icon Walk', 'Pixel Map', 'down-1', 66), icon46(2, 'Icon Wall', 'Ground', 'wall', 72), icon46(3, 'Icon Coin', 'Gold Coin', 'coin-1', 84), icon46(4, 'Icon Danger', 'Drone', 'drone-a', 48), icon46(5, 'Icon Win', 'Jewel', 'pink', 80), icon46(6, 'Icon Again', 'Tag', 'restart', 42),
      { name: 'Star', from: 'Medal', costumes: ['empty', 'gold'], x: 156, y: 128, size: 96, vars: { id: 1 }, code: `
when green flag clicked
set [id] to 1
go to x: 156 y: 128
repeat ((length of [must have]) - 1)
  create clone of [myself]
  change [id] by 1
  change y by -48
end
watch my line

when I start as a clone
watch my line

define watch my line
forever
  switch costume to ((item (id) of [done]) + 1)
  if <touching [mouse-pointer] ?> then
    say (item (id) of [must have])
  else
    say []
  end
end

when I receive [checked]
if <(id) = (line)> then
  repeat 12
    turn right 30 degrees
  end
end` },
      { name: 'Report', from: 'Medal', costumes: ['gold'], x: -60, y: 0, size: 60, visible: false, sounds: ['Triumph'], give: `
when green flag clicked
hide
wait 0.2 seconds
wait until <(done count) = 6>
start sound [Triumph]
set size to 60 %
show
repeat 15
  change size by 16
  turn right 24 degrees
end
say [6 of 6. The spec is real!] for 4 seconds
hide` }
    ],
    steps: [
      { title: 'A tool that checks off', do: 'The list done has a 0 for each must-have. The block check off (number) changes a 0 to 1, but only once. Then it tells the board which line it was.', code: 'if <(item (number) of [done]) = 0> then\n  replace item (number) of [done] with 1\nend' },
      { title: 'The board', do: 'One star clone for each line. It looks up its own number in done, and under the mouse it reads its line from the list must have.' },
      { title: 'Walk by looking it up', do: 'Before each step, read the letter of the next place from map. A # is a wall. Everything else is free, so Pixel glides there.', code: 'set [tile] to (letter ((pixel column) + (right)) of (item ((pixel row) + (down)) of [map]))' },
      { title: 'Coins from the same map', do: 'Go through all rows and columns. Every o becomes a coin clone. A coin that Pixel touches sends coin and is gone.' },
      { title: 'Let the game check itself', do: 'The stage listens to walked, bumped, coin and caught. Each message proves one line. For line 1, collect the different directions in the list ways.' },
      { title: 'Win, lose, again', do: 'Six coins win, three hits lose. Space starts a new game, and that proves the last line. The board keeps its stars until you click the flag.' }
    ],
    hints: ['Pixel walks through walls? Say tile and check column and row. The first letter has number 1.', 'A star turns gold too early? Check it off where it really happens, not where a key is pressed.', 'Coins double after the second game? Coin clones have id 1 and must go first.'],
    extra: ['Change the map in the list. Everything else keeps working.', 'Add a seventh must-have, such as a time limit, with its own proof.', 'Make a second list with nice-to-haves and silver stars.'],
    play: [['wait', 0.4], ['is', 'clones("Coin") === 6 && clones("Wall") === 41 && clones("Star") === 5 && l("done").join() === "0,0,0,0,0,0"', 'map, coins and board stand'], ['key', 'up arrow', 0.1], ['wait', 0.2], ['is', 's("Pixel").y === 120 && l("done")[1] == 1 && v("done count") === 1', 'a wall stops and is checked'], ['key', 'right arrow', 0.1], ['wait', 0.2], ['is', 's("Pixel").x > -180 && s("Pixel").y === 120', 'walks'], ['key', 'left arrow', 0.1], ['wait', 0.2], ['key', 'down arrow', 0.1], ['wait', 0.2], ['is', 'l("done")[0] == 0', 'three ways are not four'], ['key', 'up arrow', 0.1], ['wait', 0.2], ['is', 'l("done")[0] == 1', 'four ways'], ['down', 'down arrow'], ['wait', 0.45], ['up', 'down arrow'], ['wait', 0.2], ['is', 'v("coins") >= 1 && l("done")[2] == 1', 'a coin'], ['wait', 0.2], ['shot'], ['put', 'Pixel', -60, 0], ['set', 'pixel column', 5], ['set', 'pixel row', 5], ['wait', 5], ['is', 'v("hearts") < 3 && l("done")[3] == 1', 'the drone is a danger'], ['set', 'coins', 5], ['put', 'Pixel', -60, 120], ['wait', 0.3], ['is', 'v("state") === "won" && l("done")[4] == 1 && v("done count") === 5 && s("Pixel").saying.includes("won")', 'winning is proved'], ['key', 'space', 0.1], ['wait', 0.6], ['is', 'v("state") === "play" && clones("Coin") === 6 && v("coins") === 0 && v("done count") === 6 && s("Report").visible && s("Pixel").x === -180', 'playing again is the last line'], ['set', 'hearts', 1], ['put', 'Pixel', 60, 0], ['wait', 6], ['flag'], ['wait', 0.4], ['is', 'v("done count") === 0 && l("done").join() === "0,0,0,0,0,0"', 'the flag clears the board'], ['is', 'clones("Coin") === 6 && clones("Wall") === 41 && !s("Report").visible', 'and builds one map only']]
  },
  tough: {
    title: 'Deep Sea Lab', story: 'Your spec has five must-haves. Build the thinnest game that shows them all: a diver, one shark and three starfish that belong in the tank. The game ticks each line when it really happens.', how: 'Arrow keys swim. Touch a starfish to carry it, then bring it to the tank. Keep away from the shark and watch your air.',
    backdrops: ['Underwater 1', 'Underwater 2'], vars: { air: 90, delivered: 0, carrying: 0, hunting: 0, ticked: 0, over: 0, i: 0, missing: '' }, show: ['air', 'delivered', 'spec'],
    lists: { spec: [], done: [], ways: [], 'must have': ['Swim 4 ways', 'Shark hunts', 'Air runs down', '3 samples', 'A win'], 'nice to have': ['Bubbles', 'Second shark', 'Music'] },
    stage: { code: `
when green flag clicked
switch backdrop to [Underwater 1]
set [over] to 0
set [air] to 90
set [delivered] to 0
set [carrying] to 0
set [hunting] to 0
load spec
broadcast [dive]
repeat until <(over) = 1>
  wait 1 seconds
  if <(over) = 0> then
    change [air] by -1
    if <(air) < 1> then
      set [air] to 0
      set [over] to 1
      broadcast [no air]
    end
  end
end

define load spec :: fast
delete all of [spec]
delete all of [done]
delete all of [ways]
set [ticked] to 0
set [i] to 0
repeat (length of [must have])
  change [i] by 1
  add (join [- ] (item (i) of [must have])) to [spec]
  add 0 to [done]
end` },
    sprites: [
      { name: 'Tank', from: 'Fishbowl', x: -195, y: -125, size: 140, costume: 'Fishbowl-a', sounds: ['Water Drop'], code: `
when I receive [dive]
go to x: -195 y: -125
say []

when I receive [delivery]
start sound [Water Drop]
repeat 3
  change size by 15
  wait 0.05 seconds
  change size by -15
  wait 0.05 seconds
end` },
      { name: 'Sample', from: 'Starfish', x: 120, y: -120, size: 32, sounds: ['Collect'], code: `
when I receive [dive]
show
repeat until <(delivered) = 3>
  go to x: (pick random 0 to 200) y: (pick random -140 to 40)
  set [ghost] effect to 0
  wait until <touching [Diver] ?>
  start sound [Collect]
  set [carrying] to 1
  repeat until <touching [Tank] ?>
    go to [Diver]
    change y by -22
  end
  set [carrying] to 0
  change [delivered] by 1
  broadcast [delivery]
end
hide` },
      { name: 'Shark', from: 'Shark 2', x: 150, y: 110, size: 65, dir: -90, rot: 'left-right', sounds: ['Bite'], code: `
when I receive [dive]
go to x: 150 y: 110
point in direction -90
set [hunting] to 0
repeat until <(over) = 1>
  if <(distance to [Diver]) < 125> then
    set [hunting] to 1
    switch costume to [shark2-b]
    point towards [Diver]
    move 2.6 steps
  else
    set [hunting] to 0
    switch costume to [shark2-a]
    if <<(direction) > 0> and <(direction) < 180>> then
      point in direction 90
    else
      point in direction -90
    end
    move 2 steps
    if on edge, bounce
  end
end
set [hunting] to 0` },
      { name: 'Diver', from: 'Diver2', x: -120, y: 60, size: 60, rot: 'left-right', sounds: ['Oops', 'Win', 'Lose', 'Bell Cymbal'], vars: { 'speed x': 0, 'speed y': 0, safe: 0 }, code: `
when I receive [dive]
go to x: -120 y: 60
set [speed x] to 0
set [speed y] to 0
set [safe] to 0
clear graphic effects
show
say (join [Must-haves to prove: ] (length of [must have])) for 2 seconds

when I receive [dive]
wait 0.1 seconds
repeat until <(over) = 1>
  swim
  check spec
end

when I receive [dive]
wait 0.1 seconds
repeat until <(over) = 1>
  if <<touching [Shark] ?> and <(safe) = 0>> then
    set [safe] to 1
    start sound [Oops]
    change [air] by -15
    set [speed x] to -9
    repeat 8
      set [ghost] effect to 60
      wait 0.1 seconds
      set [ghost] effect to 0
      wait 0.1 seconds
    end
    set [safe] to 0
  end
end

define swim
if <key [right arrow] pressed?> then
  change [speed x] by 0.5
  point in direction 90
  used [right]
end
if <key [left arrow] pressed?> then
  change [speed x] by -0.5
  point in direction -90
  used [left]
end
if <key [up arrow] pressed?> then
  change [speed y] by 0.5
  used [up]
end
if <key [down arrow] pressed?> then
  change [speed y] by -0.5
  used [down]
end
set [speed x] to ((speed x) * (0.9))
set [speed y] to ((speed y) * (0.9))
change x by (speed x)
change y by (speed y)

define used (way)
if <not <[ways] contains (way) ?>> then
  add (way) to [ways]
end

define check spec
if <(length of [ways]) = 4> then
  tick 1
end
if <(hunting) = 1> then
  tick 2
end
if <(air) < 85> then
  tick 3
end
if <(delivered) = 3> then
  tick 4
  tick 5
  broadcast [win]
  set [over] to 1
end

define tick (n)
if <(item (n) of [done]) = 0> then
  replace item (n) of [done] with 1
  replace item (n) of [spec] with (join [OK ] (item (n) of [must have]))
  change [ticked] by 1
  start sound [Bell Cymbal]
end

define find missing :: fast
set [missing] to []
set [i] to 0
repeat (length of [done])
  change [i] by 1
  if <<(item (i) of [done]) = 0> and <(missing) = []>> then
    set [missing] to (item (i) of [must have])
  end
end

when I receive [win]
start sound [Win]
switch backdrop to [Underwater 2]
find missing
if <(missing) = []> then
  say [All must-haves work. The slice is done!] for 3 seconds
else
  say (join [You win, but not tested yet: ] (missing)) for 3 seconds
end
stop [all]

when I receive [no air]
start sound [Lose]
say (join [Out of air. Lines proved: ] (ticked)) for 3 seconds
stop [all]` }
    ],
    steps: [
      { title: 'Read the spec', do: 'The list must have holds five lines. Copy each one with a dash in front into spec, and put a 0 for each line into done.' },
      { title: 'Line 1: swim', do: 'Give the diver speeds with friction. Remember every direction that was used in the list ways. Four ways prove the line.', code: 'set [speed x] to ((speed x) * (0.9))\nchange x by (speed x)' },
      { title: 'Line 2: the shark', do: 'Under 125 steps the shark hunts, else it patrols. A bite costs 15 air, then the diver blinks and is safe for a moment.' },
      { title: 'Line 3: air', do: 'The stage takes 1 air each second and ends the dive at 0.' },
      { title: 'Line 4: samples', do: 'The starfish waits for the diver, travels along and counts when it touches the tank. Then a new one appears.' },
      { title: 'Tick what you see', do: 'Make tick with the line number. It marks a line only once and only when the thing has really happened.', code: 'define tick (n)\nif <(item (n) of [done]) = 0> then\n  replace item (n) of [done] with 1\nend' },
      { title: 'Line 5: the end', do: 'Three samples win. If a must-have was never seen, name it, so you know what to test next.' }
    ],
    hints: ['If one bite takes all the air, the variable safe is missing. It must be 1 while the diver blinks.', 'If the starfish counts at once, check the order: touch the diver, then travel, then touch the tank.', 'Do not add bubbles yet. They are in the other list.'],
    play: [['is', 'v("air") === 90 && l("spec").length === 5 && l("spec")[0] === "- Swim 4 ways" && v("ticked") === 0', 'the spec is loaded'], ['wait', 0.3], ['key', 'right arrow', 0.4], ['key', 'down arrow', 0.4], ['key', 'left arrow', 0.4], ['is', 'v("ticked") === 0', 'three directions are not enough'], ['key', 'up arrow', 0.4], ['is', 'l("done")[0] == 1 && l("spec")[0].startsWith("OK")', 'four directions tick line 1'], ['wait', 4], ['is', 'l("done")[2] == 1', 'air runs down'], ['put', 'Shark', 110, 100], ['put', 'Diver', 0, 70], ['wait', 0.2], ['is', 'v("hunting") === 1 && l("done")[1] == 1', 'the shark hunts when near'], ['shot'], ['put', 'Diver', -150, -20], ['put', 'Shark', 200, 150], ['wait', 1.8], ['set', 'air', 80], ['put', 'Shark', -130, 0], ['wait', 1.2], ['is', 'v("air") <= 65 && v("air") > 60', 'one bite costs 15 once'], ['put', 'Shark', 200, 150], ['put', 'Diver', -195, -100], ['wait', 2], ['is', 'v("delivered") === 0', 'no sample, no delivery'], ['is', '(window.sx = s("Sample").x, window.sy = s("Sample").y, true)', 'where is the starfish'], ['put', 'Diver', 100, -50], ['put', 'Sample', 100, -50], ['wait', 0.2], ['is', 'v("carrying") === 1', 'carries it'], ['put', 'Diver', -195, -100], ['wait', 0.3], ['is', 'v("delivered") === 1 && v("carrying") === 0', 'delivered once'], ['set', 'delivered', 2], ['put', 'Shark', 200, 150], ['put', 'Diver', 60, -100], ['put', 'Sample', 60, -100], ['wait', 0.2], ['put', 'Diver', -195, -100], ['wait', 0.4], ['is', 'v("ticked") === 5 && s("Diver").saying.startsWith("All must-haves")', 'all five lines are proved'], ['wait', 3.5], ['flag'], ['is', 'v("ticked") === 0 && v("delivered") === 0 && v("air") === 90 && l("ways").length === 0', 'plays again cleanly'], ['set', 'air', 1], ['wait', 1.3], ['is', 's("Diver").saying.startsWith("Out of air")', 'loses with no air']]
  },
  questions: [
    { l: 1, q: 'What is a spec?', a: ['A list of what the game must do', 'The code of the main sprite', 'A drawing of the title screen', 'The score of the best player'], why: 'It says what you will build before you build it.' },
    { l: 1, q: 'Which of these is a must-have for a dodging game?', a: ['Something to dodge', 'A second song', 'Ten hero costumes', 'A credits page with stars'], why: 'Without a danger there is no dodging game.' },
    { l: 1, q: 'What is a slice?', a: ['A thin version that works from start to end', 'Only the first level, but in full detail', 'All sprites, but without code', 'Half of the code of each sprite'], why: 'It has a little of every part, so you can play it.' },
    { l: 1, q: 'Time is running out. What do you cut first?', a: ['Nice-to-haves', 'Must-haves', 'The testing', 'The way to win'], why: 'The game still works without the nice-to-haves.' },
    { l: 2, q: 'Which line can be tested with yes or no?', a: ['The door opens after 3 keys', 'The game feels exciting', 'The controls are good', 'The enemy is really cool'], why: 'You can collect 3 keys and look at the door.' },
    { l: 2, q: 'What does the owl say?', code: 'delete all of [must have]\nadd [Player] to [must have]\nadd [Danger] to [must have]\nadd [Goal] to [must have]\ndelete 2 of [must have]\nsay (join (length of [must have]) (item 2 of [must have]))', prove: ['s("Cat").saying'], a: ['2Goal', '3Danger', '2Danger', '3Goal'], why: 'After Danger is deleted, Goal moves up to place 2 and two lines are left.' },
    { l: 2, q: 'tick 3 runs five times. What is ticked?', code: 'when green flag clicked\nset [ticked] to 0\ndelete all of [done]\nrepeat 4\n  add 0 to [done]\nend\nrepeat 5\n  tick 3\nend\n\ndefine tick (n)\nif <(item (n) of [done]) = 0> then\n  replace item (n) of [done] with 1\n  change [ticked] by 1\nend', prove: ['v("ticked")'], a: ['1', '5', '3', '4'], why: 'Only the first call finds a 0. After that the item is 1.' },
    { l: 2, q: 'The shark is 80 steps away. What does it do?', code: 'if <(distance to [Diver]) < 125> then\n  point towards [Diver]\n  move 3 steps\nelse\n  move 2 steps\nend', a: ['It swims toward the diver', 'It swims straight on', 'It stands still', 'It swims away'], why: '80 is less than 125, so the first part runs.' },
    { l: 2, q: 'A must-have says "enemies, five levels and a shop". What is wrong with it?', a: ['It is three things in one line', 'It is too short to understand', 'A shop can never be tested', 'It should be a nice-to-have'], why: 'Split it, so each part can be built, tested and ticked alone.' },
    { l: 3, q: 'Which plan is the best slice of a kitchen game with 20 recipes?', a: ['One recipe that you can cook, serve and fail', 'All 20 recipe pictures, but no cooking yet', 'A long intro film and the main menu', 'Ten recipes that end before the serving'], why: 'The slice shows the whole way through the game once, with a good and a bad ending.' },
    { l: 3, q: 'What is missing after this runs?', code: 'delete all of [done]\nadd 1 to [done]\nadd 0 to [done]\nadd 1 to [done]\nadd 0 to [done]\nset [missing] to 0\nset [i] to 0\nrepeat (length of [done])\n  change [i] by 1\n  if <<(item (i) of [done]) = 0> and <(missing) = 0>> then\n    set [missing] to (i)\n  end\nend', prove: ['v("missing")'], a: ['2', '4', '0', '1'], why: 'The second test keeps the first missing line, so line 4 cannot replace it.' },
    { l: 3, q: 'All lines are ticked, but the diver can never lose. How did that happen?', a: ['Losing was not in the spec', 'The tick block counts wrongly', 'A slice may not have an ending', 'The list was too long to read'], why: 'A spec only proves what is in it. Read it again and ask what is missing.' },
    { l: 3, q: 'One bite takes 45 air in place of 15. Which fix fits the spec "a bite costs 15"?', code: 'forever\n  if <touching [Shark] ?> then\n    change [air] by -15\n  end\nend', a: ['Be safe for a moment after a bite', 'Give the diver three times the air', 'Let a bite cost 5 air each time', 'Make the shark three times slower'], why: 'The test runs on each pass while they touch. A short safe time makes one bite count once.' },
    { l: 3, q: 'You have 60 minutes. The must-haves need 15, 20, 10 and 10 minutes, and one nice-to-have needs 15. What fits?', code: 'set [left] to 60\nchange [left] by -15\nchange [left] by -20\nchange [left] by -10\nchange [left] by -10', prove: ['(v("left") === 5 && "All must-haves, 5 minutes left")'], a: ['All must-haves, 5 minutes left', 'All must-haves and the nice one', 'Only three of the must-haves', 'The nice one and two must-haves'], why: 'The must-haves need 55 minutes. The nice-to-have does not fit any more.' }
  ]
}
