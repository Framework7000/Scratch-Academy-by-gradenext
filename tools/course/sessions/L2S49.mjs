// warm-up helpers
const lamp49 = (n) => [{ name: 'Lamp ' + n, from: 'Signal Light', costumes: ['off', 'green', 'red'], x: -91 + n * 26, y: 136, size: 48, give: `
when green flag clicked
switch costume to [off]

when I receive [show results]
switch costume to [off]
if <(item ${n} of [results]) = [pass]> then
  switch costume to [green]
end
if <(item ${n} of [results]) = [fail]> then
  switch costume to [red]
end` }, { name: 'Number ' + n, from: 'Glyph', costumes: [String(n)], x: -91 + n * 26, y: 98, size: 48 }]
const pine49 = (n, x, size) => ({ name: 'Pine ' + n, from: 'Scenery', costumes: ['pine'], x, y: -121 + size * 0.42, size })
// end of warm-up helpers
export default {
  id: 'L2S49', title: 'Capstone: polish and test', concept: 'A test plan that covers the edges, the reset and the speed of the game',
  goals: ['I can write a test plan before I say that a game is finished.', 'I can test edge cases such as corners, zero and two keys at once.', 'I can limit the number of clones so that the game stays fast.'],
  hook: 'A bridge is not finished when it looks like a bridge. Someone drives the heaviest truck over it, in the rain, twice. Today you drive the truck over your own game.',
  explain: [
    "A **test plan** is a list of things to try, written before you try them. Each line has an action and a result you expect: \"fly into the corner, the ship stays visible\".",
    "Bugs live at the edges. **Edge cases** are the values at the end of a range: the last second, zero points, the corner of the stage, two things in the same moment, a key pressed on the title screen.",
    "Test the **reset** by playing three times in a row without the stop sign. Anything left over from round one, such as a clone, a color or a timer, shows up in round two.",
    "Test the **speed** too. Scratch allows about 300 clones, and a game gets slow long before that. Count your clones in a variable and refuse to make new ones above a **limit**."
  ],
  why: 'Players forgive a small game. They do not forgive one that breaks. The last tenth of the work decides whether they come back.',
  blocks: ['<> and <>', '() > ()', 'delete this clone', 'create clone of ()', 'clear graphic effects', 'item () of []', 'timer'],
  examples: [
    { title: 'A clone limit', code: 'if <(comets) < (limit)> then\n  change [comets] by 1\n  create clone of [myself]\nend', note: 'The clone must take 1 away again before it is deleted.' },
    { title: 'Stay inside the stage', code: 'define keep inside (right) (top)\nif <(x position) > (right)> then\n  set x to (right)\nend\nif <(x position) < ((0) - (right))> then\n  set x to ((0) - (right))\nend\nif <(y position) > (top)> then\n  set y to (top)\nend\nif <(y position) < ((0) - (top))> then\n  set y to ((0) - (top))\nend', note: 'Both tests run, so a corner works as well.' },
    { title: 'Stars from three rules', code: 'set [stars] to 0\nif <(parcels) > 2> then\n  change [stars] by 1\nend\nif <(parcels) > 5> then\n  change [stars] by 1\nend\nif <(hits) < 2> then\n  change [stars] by 1\nend', note: 'Three separate tests, not an if else chain, because the rules add up.' }
  ],
  vocab: ['Test plan: a list of tests with the results you expect.', 'Edge case: a value at the very end of what is possible.', 'Clone limit: the largest number of clones you allow.', 'Frame rate: how many pictures are drawn each second.', 'Release: the version you give to other people.'],
  teach: ['Hand out a finished small game and a plan with eight lines. Pairs tick or cross each line. Compare the crosses.', 'Collect edge cases for one block, set x to a typed number: 0, 240, 1000, a word, nothing.', 'Let a spawner run without a limit and watch the count climb. Feel how the game slows down. Then add the limit.', 'Play three rounds in a row. Ask the class to look only for leftovers.'],
  watch: ['The clone count goes up but never down, so after a while no new comets come. Every way to delete a clone must subtract 1.', 'Only the happy path is tested. Ask what happens if you do nothing, or press everything.', 'Late polish changes a rule by accident. After each polish step run the whole plan again.'],
  ask: ['What are the two parts of a test line? The action and the expected result.', 'Where do you look for bugs first? At the edges: zero, the last one, corners, the same moment.', 'Why play three rounds in a row? To find leftovers that the reset forgot.'],
  support: 'Give a plan with five lines and let the child add two edge cases of their own.',
  stretch: 'Add a hidden key that shows the number of clones and the timer, for testing only.',
  homework: 'Write a test plan with ten lines for your own game and let someone else carry it out.',
  easy: {
    title: 'The Robot Hand', story: 'Star Meadow is a small game that should go out to the world tomorrow. Nobody has time to test it by hand after every change. So you build a robot hand: it plays six tests by itself and turns the lamps green or red.', how: 'Left and right arrows move the basket, catch the stars. Press T to let the robot hand run the six tests. Space plays again.',
    backdrops: ['Soft Night'], vars: { state: 'play', testing: 0, 'robot key': 'none', score: 0, best: 0, lives: 3, 'catch points': 1, 'miss cost': 1, 'drop x': 0, 'stars out': 0, 'most stars': 0, passed: 0 }, lists: { results: [], 'test names': ['Reset', 'Edge', 'Catch', 'Miss', 'Game over', 'Star limit'] }, show: [{ name: 'score', x: 6, y: 6 }, { name: 'lives', x: 6, y: 34 }, { name: 'best', x: 6, y: 62 }],
    stage: { sounds: ['Win', 'Computer Beep', 'Lose'], code: `
when green flag clicked
delete all of [results]
set [testing] to 0
set [best] to 0
set [catch points] to 1
set [miss cost] to 1
start a new game

when [space] key pressed
if <<(state) = [over]> and <(testing) = 0>> then
  start a new game
end

define start a new game
set [robot key] to [none]
set [score] to 0
set [lives] to 3
set [stars out] to 0
set [most stars] to 0
set [state] to [play]
broadcast [new game]
wait 0.1 seconds

when I receive [missed]
change [lives] by (0 - (miss cost))
if <(lives) < 1> then
  set [state] to [over]
  if <<(testing) = 0> and <(score) > (best)>> then
    set [best] to (score)
  end
  broadcast [game over]
end

when [t] key pressed
if <(testing) = 0> then
  set [testing] to 1
  set [passed] to 0
  delete all of [results]
  broadcast [show results]
  test reset
  test edge
  test catch and miss
  test game over
  test star limit
  set [testing] to 0
  broadcast [tests done]
  start a new game
end

define report <ok>
if <ok> then
  add [pass] to [results]
  change [passed] by 1
else
  add [fail] to [results]
end
start sound [Computer Beep]
broadcast [show results]
wait 0.5 seconds

define test reset
set [score] to 7
set [lives] to 1
start a new game
report <<(score) = 0> and <(lives) = 3>>

define test edge
set [robot key] to [right]
wait 2 seconds
set [robot key] to [none]
report <<([x position] of [Basket]) > 150> and <([x position] of [Basket]) < 221>>

define drop a star at (x)
set [drop x] to (x)
broadcast [drop]
wait until <(stars out) > 0>
wait until <(stars out) = 0>

define test catch and miss
start a new game
drop a star at 0
report <<(score) = 1> and <(lives) = 3>>
drop a star at -200
report <<(score) = 1> and <(lives) = 2>>

define test game over
start a new game
set [lives] to 1
drop a star at -200
report <<(state) = [over]> and <(lives) < 1>>

define test star limit
start a new game
set [lives] to 99
repeat 25
  set [drop x] to -200
  broadcast [drop]
  wait 0.04 seconds
end
wait until <(stars out) = 0>
report <(most stars) < 11>` },
    sprites: [
      pine49(1, -206, 110), pine49(2, -150, 78), pine49(3, 205, 96),
      { name: 'Grass', from: 'Ground Strip', costumes: ['grass'], x: 0, y: -150 },
      { name: 'Star', from: 'Spark', costumes: ['star'], x: -40, y: 60, size: 140, vars: { id: 0 }, sounds: ['Collect', 'Low Boing'], code: `
when green flag clicked
set [id] to 0
hide

when I receive [new game]
if <(id) = 1> then
  delete this clone
end
if <(testing) = 0> then
  wait 0.5 seconds
  repeat until <<(state) = [over]> or <(testing) = 1>>
    set [drop x] to (pick random -200 to 200)
    drop one star
    wait (pick random 0.5 to 1.2) seconds
  end
end

when I receive [drop]
if <(id) = 0> then
  drop one star
end

define drop one star :: fast
if <(stars out) < 10> then
  change [stars out] by 1
  if <(stars out) > (most stars)> then
    set [most stars] to (stars out)
  end
  set [id] to 1
  go to x: (drop x) y: 175
  create clone of [myself]
  set [id] to 0
end

when I start as a clone
show
repeat until <<(y position) < -112> or <touching [Basket] ?>>
  change y by -5
  turn right 7 degrees
end
if <touching [Basket] ?> then
  if <not <(state) = [over]>> then
    change [score] by (catch points)
    start sound [Collect]
  end
else
  start sound [Low Boing]
  if <not <(state) = [over]>> then
    broadcast [missed]
  end
end
change [stars out] by -1
delete this clone` },
      { name: 'Basket', from: 'Aim', costumes: ['basket'], x: 0, y: -100, size: 82, rot: "don't rotate", give: `
when I receive [new game]
go to x: 0 y: -100
repeat until <(state) = [over]>
  if <<key [right arrow] pressed?> or <(robot key) = [right]>> then
    change x by 8
  end
  if <<key [left arrow] pressed?> or <(robot key) = [left]>> then
    change x by -8
  end
  if <(x position) > 215> then
    set x to 215
  end
  if <(x position) < -215> then
    set x to -215
  end
end` },
      ...[1, 2, 3, 4, 5, 6].flatMap(lamp49),
      { name: 'Chip', x: -96, y: 10, size: 78, rot: "don't rotate", give: `
when green flag clicked
say [Press T and I will test the game.] for 3 seconds

when I receive [show results]
if <(length of [results]) > 0> then
  say (join (item (length of [results]) of [test names]) (join [: ] (item (length of [results]) of [results])))
else
  say [The robot hand is playing.]
end

when I receive [tests done]
say (join (passed) [ of 6 tests passed.]) for 4 seconds

when I receive [game over]
if <(testing) = 0> then
  say (join (score) [ stars! Space plays again.])
end

when I receive [new game]
if <(testing) = 0> then
  wait 4 seconds
  say []
end` }
    ],
    steps: [
      { title: 'The game first', do: 'Stars fall, the basket catches. A caught star adds catch points, a missed star sends missed. stars out counts the stars in the air, never more than 10.' },
      { title: 'A hand for the robot', do: 'Look at the basket: it listens to the arrow keys or to the variable robot key. That is how a test can play without fingers.', code: 'if <<key [right arrow] pressed?> or <(robot key) = [right]>> then\n  change x by 8\nend' },
      { title: 'Report', do: 'The block report has one yes or no input. It adds pass or fail to results, and the lamps show it.', code: 'define report <ok>\nif <ok> then\n  add [pass] to [results]\nelse\n  add [fail] to [results]\nend' },
      { title: 'Tests 1 and 2', do: 'Reset: make a mess of score and lives, start a new game and look. Edge: hold the robot key right for 2 seconds. Is the basket still on the stage?' },
      { title: 'Tests 3, 4 and 5', do: 'Drop a star right over the basket, then one far away from it. Compare score and lives. With only 1 life left, a miss must end the game.' },
      { title: 'Test the limit, then break it', do: 'Try to drop 25 stars quickly. Never more than 10 may be out. When all lamps are green, set miss cost to 2 and run again. Which lamp turns red?' }
    ],
    hints: ['A test waits for ever? stars out must go down by 1 for a caught star and for a missed one.', 'Every test must start a new game. Otherwise it feels what the last test left behind.', 'While testing is 1, no random stars may fall. They would disturb the tests.'],
    extra: ['Write test 7: the robot hand moves to the left edge.', 'Let the tests run twice as fast.', 'Write the time that all tests need into a variable.'],
    play: [['is', '(window.r49 ??= Math.random, Math.random = () => 0.5, true)', ''], ['flag'], ['wait', 3.4], ['is', 'v("score") >= 1 && v("lives") === 3', 'the game works by hand'], ['key', 'left arrow', 0.7], ['is', 's("Basket").x < -120', 'the keys move the basket'], ['key', 't', 0.1], ['wait', 4.2], ['is', 'l("results").slice(0, 3).join() === "pass,pass,pass" || l("results").slice(0, 2).join() === "pass,pass"', 'the first tests pass'], ['wait', 14], ['is', 'l("results").join() === "pass,pass,pass,pass,pass,pass" && v("passed") === 6 && s("Lamp 6").costume === "green" && v("testing") === 0', 'six green lamps'], ['is', 'v("best") === 0 && v("lives") === 3', 'tests do not touch the best score'], ['set', 'miss cost', 2], ['key', 't', 0.1], ['wait', 18.5], ['is', 'l("results").join() === "pass,pass,pass,fail,pass,pass" && s("Lamp 4").costume === "red"', 'a broken rule is found'], ['is', '(Math.random = window.r49, true)', ''], ['wait', 0.2], ['set', 'miss cost', 1], ['set', 'lives', 3], ['wait', 1.4], ['shot'], ['set', 'lives', 1], ['key', 'left arrow', 1.2], ['wait', 8], ['is', 'v("state") === "over" && v("best") === v("score") && s("Chip").saying.includes("stars!")', 'the game can be lost'], ['key', 'space', 0.1], ['wait', 0.3], ['is', 'v("state") === "play" && v("lives") === 3 && v("score") === 0', 'and played again'], ['key', 't', 0.1], ['wait', 2], ['flag'], ['wait', 0.3], ['is', 'v("testing") === 0 && l("results").length === 0 && v("robot key") === "none" && s("Lamp 1").costume === "off"', 'the flag stops a running test']]
  },
  tough: {
    title: 'Comet Courier', story: 'Six parcels, three worlds, one minute. Fetch parcels at the ringed depot and bring each one to the world that calls. Comets cross your way, and the best couriers earn three stars.', how: 'Space starts. Arrow keys fly, and the ship keeps drifting. Touch the depot to load, then the world that calls. M switches the sound.',
    backdrops: ['Nebula'], vars: { state: 'title', parcels: 0, hits: 0, seconds: 60, comets: 0, limit: 7, loaded: 0, target: 0, stars: 0, sound: 1, best: 0 }, show: ['parcels', 'seconds', 'hits'],
    stage: { sounds: ['Collect', 'Coin', 'Bonk', 'Win', 'Lose'], code: `
when green flag clicked
set [best] to 0
set [sound] to 1
set [state] to [title]
clear board
broadcast [title]

define clear board
set [parcels] to 0
set [hits] to 0
set [seconds] to 60
set [comets] to 0
set [loaded] to 0
set [target] to 0
set [stars] to 0

when [space] key pressed
if <<(state) = [title]> or <(state) = [ready]>> then
  clear board
  set [state] to [fly]
  broadcast [start]
end

when [m] key pressed
set [sound] to ((1) - (sound))

when I receive [start]
repeat until <not <(state) = [fly]>>
  wait 1 seconds
  if <(state) = [fly]> then
    change [seconds] by -1
  end
  if <<(seconds) < 1> or <(parcels) > 5>> then
    set [state] to [over]
  end
end
if <(seconds) < 0> then
  set [seconds] to 0
end
if <(parcels) > 2> then
  change [stars] by 1
end
if <(parcels) > 5> then
  change [stars] by 1
end
if <<(hits) < 2> and <(parcels) > 0>> then
  change [stars] by 1
end
if <(stars) > (best)> then
  set [best] to (stars)
end
broadcast [show stars]

when I receive [load sound]
play it [Collect]

when I receive [coin sound]
play it [Coin]

when I receive [hit sound]
play it [Bonk]

when I receive [show stars]
if <(stars) > 0> then
  play it [Win]
else
  play it [Lose]
end

define play it (name)
if <(sound) = 1> then
  start sound (name)
end` },
    sprites: [
      { name: 'Depot', from: 'Planet2', x: -175, y: -125, size: 95, code: `
when green flag clicked
go to x: -175 y: -125

when I receive [start]
say []
repeat until <not <(state) = [fly]>>
  if <(loaded) = 0> then
    set [brightness] effect to (([sin] of ((timer) * 400)) * 25)
    if <touching [Ship] ?> then
      set [loaded] to 1
      set [target] to (((target) + (pick random 0 to 1)) mod 3)
      change [target] by 1
      broadcast [load sound]
      broadcast [call]
    end
  else
    set [brightness] effect to 0
  end
end
clear graphic effects` },
      { name: 'Earth', from: 'Earth', x: 175, y: 105, size: 62, vars: { id: 1 }, code: `
when green flag clicked
go to x: 175 y: 105
wait for parcel

when I receive [start]
wait for parcel

define wait for parcel
say []
set size to 62 %

when I receive [call]
if <(target) = (id)> then
  say [Parcel for Earth, please!]
  repeat until <<(loaded) = 0> or <not <(state) = [fly]>>>
    set size to ((62) + (([sin] of ((timer) * 400)) * 6)) %
    if <touching [Ship] ?> then
      set [loaded] to 0
      change [parcels] by 1
      broadcast [coin sound]
    end
  end
  wait for parcel
end` },
      { name: 'Goldy', from: 'Ball', x: -165, y: 100, size: 135, costume: 'ball-a', vars: { id: 2 }, code: `
when green flag clicked
go to x: -165 y: 100
wait for parcel

when I receive [start]
wait for parcel

define wait for parcel
say []
set size to 135 %

when I receive [call]
if <(target) = (id)> then
  say [Goldy is waiting!]
  repeat until <<(loaded) = 0> or <not <(state) = [fly]>>>
    set size to ((135) + (([sin] of ((timer) * 400)) * 12)) %
    if <touching [Ship] ?> then
      set [loaded] to 0
      change [parcels] by 1
      broadcast [coin sound]
    end
  end
  wait for parcel
end` },
      { name: 'Limey', from: 'Button1', x: 175, y: -115, size: 72, vars: { id: 3 }, code: `
when green flag clicked
go to x: 175 y: -115
wait for parcel

when I receive [start]
wait for parcel

define wait for parcel
say []
set size to 72 %

when I receive [call]
if <(target) = (id)> then
  say [Over here, Limey!]
  repeat until <<(loaded) = 0> or <not <(state) = [fly]>>>
    set size to ((72) + (([sin] of ((timer) * 400)) * 7)) %
    if <touching [Ship] ?> then
      set [loaded] to 0
      change [parcels] by 1
      broadcast [coin sound]
    end
  end
  wait for parcel
end` },
      { name: 'Comet', from: 'Rocks', x: 0, y: 0, size: 35, visible: false, vars: { 'side speed': 0, 'up speed': 0 }, code: `
when green flag clicked
hide

when I receive [start]
hide
repeat until <not <(state) = [fly]>>
  if <(comets) < (limit)> then
    change [comets] by 1
    create clone of [myself]
  end
  wait ((0.5) + ((seconds) / 60)) seconds
end

when I start as a clone
go to x: (((pick random 0 to 1) * 460) - 230) y: (pick random -90 to 90)
set size to (pick random 22 to 40) %
set [side speed] to (pick random 2.0 to 4.5)
if <(x position) > 0> then
  set [side speed] to ((0) - (side speed))
end
set [up speed] to (pick random -1.0 to 1.0)
show
repeat until <<([abs] of (x position)) > 231> or <not <(state) = [fly]>>>
  change x by (side speed)
  change y by (up speed)
  turn right 4 degrees
end
change [comets] by -1
delete this clone` },
      { name: 'Ship', from: 'Rocketship', x: 0, y: 0, size: 32, rot: "don't rotate", costumes: ['rocketship-e', 'rocketship-a', 'rocketship-b'], vars: { 'drift x': 0, 'drift y': 0, safe: 0 }, code: `
when I receive [title]
go to x: 0 y: -10
clear graphic effects
switch costume to [rocketship-e]
say [Comet Courier. Press space to fly!]

when I receive [start]
say []
clear graphic effects
go to x: 0 y: 0
set [drift x] to 0
set [drift y] to 0
set [safe] to 0
repeat until <not <(state) = [fly]>>
  switch costume to [rocketship-e]
  steer
  set [drift x] to ((drift x) * (0.94))
  set [drift y] to ((drift y) * (0.94))
  change x by (drift x)
  change y by (drift y)
  keep inside 215 145
end

define steer
if <key [right arrow] pressed?> then
  push 0.45 0
end
if <key [left arrow] pressed?> then
  push -0.45 0
end
if <key [up arrow] pressed?> then
  push 0 0.45
end
if <key [down arrow] pressed?> then
  push 0 -0.45
end

define push (side) (up)
change [drift x] by (side)
change [drift y] by (up)
switch costume to [rocketship-a]

define keep inside (right) (top)
if <([abs] of (x position)) > (right)> then
  set x to ((right) * ((x position) / ([abs] of (x position))))
  set [drift x] to 0
end
if <([abs] of (y position)) > (top)> then
  set y to ((top) * ((y position) / ([abs] of (y position))))
  set [drift y] to 0
end

when I receive [start]
wait 0.5 seconds
repeat until <not <(state) = [fly]>>
  if <<touching [Comet] ?> and <(safe) = 0>> then
    set [safe] to 1
    change [hits] by 1
    change [seconds] by -2
    broadcast [hit sound]
    set [drift x] to ((drift x) * -1)
    set [drift y] to ((drift y) * -1)
    repeat 6
      set [ghost] effect to 65
      wait 0.1 seconds
      set [ghost] effect to 0
      wait 0.1 seconds
    end
    set [safe] to 0
  end
end

when I receive [show stars]
clear graphic effects
switch costume to [rocketship-e]
glide 0.6 secs to x: 0 y: -60
say (join (join (parcels) [ parcels, best rating ]) (join (best) [ stars. Space flies again.]))
set [state] to [ready]` },
      { name: 'Cargo', from: 'Gift', x: 0, y: 0, size: 30, visible: false, code: `
when green flag clicked
hide
forever
  if <<(loaded) = 1> and <(state) = [fly]>> then
    go to [Ship]
    change y by -34
    show
  else
    hide
  end
end` },
      { name: 'Rating', from: 'Star', x: -70, y: 40, size: 130, visible: false, vars: { n: 0 }, sounds: ['Xylo4'], code: `
when green flag clicked
hide
set [n] to 0

when I receive [show stars]
if <(n) = 0> then
  hide
  repeat 3
    change [n] by 1
    create clone of [myself]
    wait 0.3 seconds
  end
  set [n] to 0
end

when I start as a clone
go to x: (((n) * 70) - 140) y: 45
if <(n) > (stars)> then
  set [brightness] effect to -60
  set [ghost] effect to 40
end
show
set size to 40 %
repeat 12
  change size by (((130) - (size)) * (0.3))
end

when I receive [start]
if <(n) > 0> then
  delete this clone
end` }
    ],
    steps: [
      { title: 'Plan the states', do: 'title, fly, over and ready. One block called clear board sets every number, and it runs before each flight.' },
      { title: 'Make it drift', do: 'Arrow keys push the drift. Friction takes a little away. Stop the ship at the edges and test all four corners.' },
      { title: 'Load and deliver', do: 'The depot loads the ship and picks a world, never the same one twice in a row. That world calls, and a touch there counts one parcel.' },
      { title: 'Limit the comets', do: 'Make a clone only if comets is under limit. Each comet takes 1 away before it deletes itself.', code: 'if <(comets) < (limit)> then\n  change [comets] by 1\n  create clone of [myself]\nend' },
      { title: 'One hit, one price', do: 'A hit costs 2 seconds and turns the drift around. While the ship blinks it is safe.' },
      { title: 'Polish the feedback', do: 'Worlds pulse while they wait, the parcel hangs below the ship, and the stage plays all sounds if sound is 1.' },
      { title: 'Rate the flight', do: 'One star for 3 parcels, one for all 6, one for fewer than 2 hits. Show them one after another.' },
      { title: 'Run your test plan', do: 'Try: no key at all, corners, space during a flight, six parcels, and three rounds in a row.' }
    ],
    hints: ['No new comets after a while? Some clones are deleted without taking 1 from comets.', 'If the stars of the last round stay on the stage, they do not listen to start.', 'If you load without a touch, the ship may start on top of the depot. Check its first place.'],
    play: [['is', 'v("state") === "title" && s("Ship").saying.startsWith("Comet Courier")', 'opens with a title'], ['wait', 1], ['is', 'v("seconds") === 60 && clones("Comet") === 0', 'nothing runs on the title'], ['key', 'space'], ['wait', 0.1], ['is', 'v("state") === "fly" && v("parcels") === 0', 'space starts'], ['key', 'right arrow', 0.4], ['is', '(window.sx = s("Ship").x) > 10', 'flies'], ['wait', 0.3], ['is', 's("Ship").x > window.sx', 'and drifts on'], ['put', 'Ship', 175, 105], ['wait', 0.2], ['is', 'v("parcels") === 0', 'no parcel, no delivery'], ['put', 'Ship', -175, -120], ['wait', 0.2], ['is', 'v("loaded") === 1 && v("target") >= 1 && v("target") <= 3 && s("Cargo").visible', 'the depot loads one parcel and a world calls'], ['is', '["Earth", "Goldy", "Limey"].filter((w) => s(w).saying).length === 1', 'only one world calls'], ['put', 'Ship', 0, 0], ['wait', 3], ['shot'], ['set', 'loaded', 0], ['wait', 0.2], ['put', 'Ship', 0, 0], ['set', 'target', 0], ['down', 'right arrow'], ['down', 'up arrow'], ['wait', 4], ['is', 's("Ship").x === 215 && s("Ship").y === 145', 'the corner holds'], ['up', 'right arrow'], ['up', 'up arrow'], ['wait', 10], ['is', 'clones("Comet") <= 7 && clones("Comet") === v("comets")', 'the clone count is right and under the limit'], ['set', 'loaded', 0], ['put', 'Ship', -175, -120], ['wait', 0.2], ['is', '(window.goal = ["", "Earth", "Goldy", "Limey"][v("target")]).length > 0', 'who calls'], ['set', 'parcels', 5], ['set', 'hits', 0], ['put', 'Ship', 175, 105], ['wait', 0.15], ['put', 'Ship', -165, 100], ['wait', 0.15], ['put', 'Ship', 175, -115], ['wait', 0.15], ['is', 'v("parcels") === 6', 'counts one parcel at the right world'], ['wait', 3], ['is', 'v("stars") === 3 && v("best") === 3 && clones("Rating") === 3 && v("state") === "ready"', 'three stars'], ['is', 'clones("Comet") === 0', 'all comets are gone'], ['key', 'space'], ['wait', 0.2], ['is', 'v("state") === "fly" && v("parcels") === 0 && v("hits") === 0 && v("seconds") === 60 && clones("Rating") === 0', 'round two starts clean'], ['set', 'seconds', 1], ['wait', 3], ['is', 'v("stars") === 0 && v("best") === 3 && v("state") === "ready"', 'no parcels, no stars, best is kept'], ['key', 'm'], ['is', 'v("sound") === 0', 'the sound switch'], ['flag'], ['is', 'v("state") === "title" && v("sound") === 1', 'the flag goes back to the title']]
  },
  questions: [
    { l: 1, q: 'What belongs in each line of a test plan?', a: ['An action and the expected result', 'A sprite and its first costume', 'A sound and its volume', 'A player and a high score'], why: 'Without an expected result you cannot say pass or fail.' },
    { l: 1, q: 'Which test tries an edge case?', a: ['Playing until the timer is exactly 0', 'Clicking the flag and watching the intro', 'Playing one normal round to the middle', 'Asking a friend if the colors look nice'], why: 'Zero, the last second and the corner of the stage are edge cases.' },
    { l: 1, q: 'Why set a limit for clones?', a: ['Too many clones make the game slow', 'Clones cost points in Scratch', 'Clones cannot be deleted', 'A sprite may have only two clones'], why: 'Every clone runs scripts. Scratch also stops making new ones at about 300.' },
    { l: 1, q: 'What do you find by playing three rounds in a row?', a: ['Things the reset forgot', 'The best costume', 'The name of the player', 'A faster computer'], why: 'Leftovers from round one show up in round two.' },
    { l: 2, q: 'The limit is 5. How many comets exist after 9 tries?', code: 'set [comets] to 0\nset [limit] to 5\nrepeat 9\n  if <(comets) < (limit)> then\n    change [comets] by 1\n  end\nend', prove: ['v("comets")'], a: ['5', '9', '4', '6'], why: 'The test is true while the count is 0 to 4. At 5 no more are made.' },
    { l: 2, q: '6 parcels and 3 hits. How many stars?', code: 'set [parcels] to 6\nset [hits] to 3\nset [stars] to 0\nif <(parcels) > 2> then\n  change [stars] by 1\nend\nif <(parcels) > 5> then\n  change [stars] by 1\nend\nif <(hits) < 2> then\n  change [stars] by 1\nend', prove: ['v("stars")'], a: ['2', '3', '1', '0'], why: 'Both parcel tests are true. With 3 hits the last star is lost.' },
    { l: 2, q: 'The ship flies into the top right corner. Where does it stop?', code: 'go to x: 230 y: 170\nif <(x position) > 215> then\n  set x to 215\nend\nif <(y position) > 145> then\n  set y to 145\nend', prove: ['(s("Cat").x + ", " + s("Cat").y)'], a: ['215, 145', '230, 145', '215, 170', '230, 170'], why: 'Both tests run one after the other, so both values are fixed.' },
    { l: 2, q: 'The game must end with 6 parcels. Which test also works if two parcels arrive in the same moment?', a: ['parcels > 5', 'parcels = 6', 'parcels < 6', 'parcels = 5'], why: 'If the count jumps from 5 to 7, the test for exactly 6 never becomes true.' },
    { l: 2, q: 'Which test line is written best?', a: ['Press space during a flight: nothing changes', 'Look at whether the game is good', 'Space', 'The ship should be nice to fly'], why: 'It says what to do and what must happen.' },
    { l: 3, q: 'At first comets fly, but after a minute no new ones come. What is the reason?', code: 'when I start as a clone\nshow\nrepeat until <(x position) < -220>\n  change x by -4\nend\ndelete this clone', a: ['comets is not lowered before the delete', 'The clones move too slowly to be seen', 'The loop should be a forever loop', 'The original comet must be shown first'], why: 'The count stays at the limit although the clones are gone. Change it by -1 before the delete.' },
    { l: 3, q: 'What is wrong with this star rule for a player with 6 parcels?', code: 'set [stars] to 0\nif <(parcels) > 2> then\n  set [stars] to 1\nelse\n  if <(parcels) > 5> then\n    set [stars] to 2\n  end\nend', a: ['The second test is never reached', 'The first test is false for 6', 'It gives two stars too many', 'It works only for 5 parcels'], why: '6 is more than 2, so the first part runs and the else part is skipped.' },
    { l: 3, q: 'What does the sprite say?', code: 'when green flag clicked\nset [text] to []\ntest 0\ntest 1\ntest 60\ntest 61\nsay (text)\n\ndefine test (n)\nif <<(n) > 0> and <(n) < 61>> then\n  set [text] to (join (text) [Y])\nelse\n  set [text] to (join (text) [N])\nend', prove: ['s("Cat").saying'], a: ['NYYN', 'YYYN', 'NYYY', 'NYNN'], why: 'The rule allows 1 to 60. The four numbers test both edges from both sides.' },
    { l: 3, q: 'You fix a bug one hour before the release. What must you do next?', a: ['Run the whole test plan again', 'Test only the line that you changed', 'Add one more small feature', 'Release it, because it is fixed'], why: 'A fix can break something else. The plan finds it in a few minutes.' },
    { l: 3, q: 'The ship is hit once but loses 12 seconds. The plan says 2. Which cause fits?', a: ['There is no safe time after a hit', 'The timer starts at the wrong number', 'The comets are too small to touch', 'The ship is too close to the depot'], why: 'The ship touches the comet for several passes, and each pass takes 2 seconds.' }
  ]
}
