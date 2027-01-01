// warm-up helpers
const lamp44 = (n, x) => ({ name: 'Test Lamp ' + n, from: 'Signal Light', costumes: ['off', 'green', 'red'], x, y: 70, size: 56, give: `
when green flag clicked
switch costume to [off]

when I receive [show tests]
switch costume to [off]
if <(item ${n} of [results]) = [pass]> then
  switch costume to [green]
end
if <(item ${n} of [results]) = [fail]> then
  switch costume to [red]
end` })
const label44 = (s, i, x) => ({ name: 'Label ' + (i + 1), from: 'Glyph', costumes: [s], x, y: 116, size: 62 })
// end of warm-up helpers
export default {
  id: 'L2S44', title: 'Advanced debugging', concept: 'Four hidden traps and tests that check themselves',
  goals: ['I can spot a race condition and fix it with broadcast and wait.', 'I can choose between a variable for all sprites and one for this sprite only.', 'I can write a small test that says pass or fail.'],
  hook: 'Some bugs hide when you look at them. The game works nine times, and the tenth time it breaks. Those are not ghosts. They are four old tricks, and you can learn them all.',
  explain: [
    "A **race condition** is when two scripts run at once and the result depends on who is faster. If you need the result of another sprite, use **broadcast and wait**, so nobody has to guess the time.",
    "**Wrong scope**: clones that share one variable all overwrite it. If each clone needs its own value, make the variable **for this sprite only**.",
    "**A loop started twice**: two scripts both start a forever loop, and now everything moves at double speed. Give each run a number. A loop stops as soon as its number is no longer the newest.",
    "**Off by one**: a loop does one round too many or too few. Check the first and the last round by hand. A list with 5 items is read with 1 to 5, not with 0 to 4."
  ],
  why: 'Programmers write self-tests that run in seconds after every change. A test that finds a bug today saves a whole evening next week.',
  blocks: ['broadcast () and wait', 'if <> then else', 'define () with inputs', 'item () of []', 'stop [other scripts in sprite]', '() = ()', 'create clone of ()'],
  examples: [
    { title: 'A race and its fix', code: 'broadcast [count coins] and wait\nif <(coins) = 10> then\n  say [All here]\nend', note: 'With a plain broadcast the if would run before the counting is done.' },
    { title: 'A loop with a run number', code: 'define tick loop (mine)\nrepeat until <not <(mine) = (run)>>\n  change [ticks] by 1\n  wait 0.1 seconds\nend', note: 'When a newer loop starts, run changes and the old loop ends by itself.' },
    { title: 'A test that checks itself', code: 'define check (name) (got) (wanted)\nif <(got) = (wanted)> then\n  add (join (name) [: pass]) to [report]\nelse\n  add (join (name) [: FAIL]) to [report]\nend', note: 'One block can test everything: what did we get, and what did we want?' }
  ],
  vocab: ['Race condition: a result that depends on which script is faster.', 'Scope: which sprites can see and change a variable.', 'Off by one: one round too many or too few.', 'Self-test: code that checks other code and reports.', 'Reproduce: to make a bug happen again on purpose.'],
  teach: ['Two children run to the board. One writes a number, the other reads it aloud. Sometimes the reader is first. That is a race.', 'Give five clones one shared variable and let each say it. They all say the same. Then make it for this sprite only.', 'Count fence posts and gaps on the board: 6 posts, 5 gaps. Ask how many hops from the first to the last post.', 'Break a working block on purpose and run the self-test. The class should see FAIL. A test that cannot fail is useless.'],
  watch: ['The fix for a race is a longer wait. It works today and breaks on a slow computer. Use broadcast and wait.', 'A test compares the value with itself, so it always passes. Write down the wanted value first.', 'Several things are changed at once while searching. Change one block, test, then go on.'],
  ask: ['Why is wait 0.5 seconds a weak fix for a race? The other script may need longer than that.', 'When should a variable be for this sprite only? When each clone needs its own value.', 'How many hops are there between 6 stairs? 5.'],
  support: 'Hunt one trap at a time. Run only its test and read the script aloud before you change it.',
  stretch: 'Add a fifth test of your own for a bug that you once had in a real project.',
  homework: 'Write down a bug you met in this course: what you saw, what you thought it was, and what it really was.',
  easy: {
    title: 'Stair Builder', story: 'Five gems wait on five heights. Build a staircase with exactly the right number of steps, and Pixel can fetch them. But stairs have a famous trap: one step too few. Your builder needs a self-test that finds it.', how: 'Up and down arrows choose the steps, space builds. Click Run for the self-test with 1, 5 and 12 steps. The switch puts the bug in, so you can see the test fail.',
    backdrops: ['Crystal Cave'], vars: { state: 'choose', steps: 3, target: 6, gems: 0, tries: 0, bug: 0, column: 0, row: 0, crates: 0, last: 0 }, lists: { results: [], 'test sizes': [1, 5, 12] }, show: [{ name: 'steps', x: 6, y: 6 }, { name: 'gems', x: 6, y: 34 }, { name: 'tries', x: 6, y: 62 }],
    stage: { sounds: ['Win', 'Oops', 'Computer Beep'], code: `
when green flag clicked
set [gems] to 0
set [tries] to 0
set [bug] to 0
set [steps] to 3
delete all of [results]
broadcast [new gem]

when I receive [new gem]
broadcast [clear]
set [target] to (pick random 2 to 12)
set [state] to [choose]

when [up arrow] key pressed
if <<(state) = [choose]> and <(steps) < 12>> then
  change [steps] by 1
end

when [down arrow] key pressed
if <<(state) = [choose]> and <(steps) > 1>> then
  change [steps] by -1
end

when [space] key pressed
if <(state) = [choose]> then
  set [state] to [build]
  change [tries] by 1
  broadcast [build] and wait
  broadcast [climb] and wait
  if <(steps) = (target)> then
    change [gems] by 1
    start sound [Win]
    broadcast [taken]
    wait 1 seconds
    if <(gems) = 5> then
      set [state] to [won]
      broadcast [won]
    else
      broadcast [new gem]
    end
  else
    start sound [Oops]
    wait 1 seconds
    broadcast [clear]
    set [state] to [choose]
  end
end

when I receive [run tests]
if <(state) = [choose]> then
  set [state] to [test]
  delete all of [results]
  broadcast [show tests]
  test stairs with (item 1 of [test sizes])
  test stairs with (item 2 of [test sizes])
  test stairs with (item 3 of [test sizes])
  set [steps] to 3
  broadcast [clear]
  set [state] to [choose]
end

define test stairs with (count)
set [steps] to (count)
broadcast [build] and wait
if <<(crates) = (((count) * ((count) + 1)) / 2)> and <(last) = (count)>> then
  add [pass] to [results]
else
  add [fail] to [results]
end
start sound [Computer Beep]
broadcast [show tests]
wait 1 seconds` },
    sprites: [
      { name: 'Ground', from: 'Ground Strip', costumes: ['moon'], x: 0, y: -169 },
      { name: 'Height Mark', from: 'Spark', costumes: ['dot'], x: -160, y: -106, size: 55, give: `
when green flag clicked
go to x: -160 y: -106
set size to 55 %
repeat 11
  create clone of [myself]
  change y by 22
end

when I start as a clone
if <<(y position) = -18> or <(y position) = 92>> then
  set size to 110 %
end` },
      { name: 'Crate', from: 'Tile', costumes: ['crate'], x: -108, y: -128, size: 57, vars: { id: 0 }, sounds: ['Wood Tap'], code: `
when green flag clicked
set [id] to 0
hide

when I receive [clear]
if <(id) > 0> then
  delete this clone
end

when I receive [build]
if <(id) > 0> then
  delete this clone
end
start sound [Wood Tap]
build stairs with (steps) steps

define build stairs with (count) steps :: fast
set [crates] to 0
set [column] to 1
repeat ((count) - (bug))
  stack (column) crates in column (column)
  set [last] to (column)
  change [column] by 1
end

define stack (height) crates in column (number) :: fast
set [row] to 1
repeat (height)
  change [crates] by 1
  set [id] to (crates)
  go to x: (((number) * 22) - 130) y: (((row) * 22) - 150)
  create clone of [myself]
  change [row] by 1
end
set [id] to 0

when I start as a clone
show` },
      { name: 'Gem', from: 'Jewel', costumes: ['pink'], x: 2, y: 14, size: 78, rot: "don't rotate", code: `
when I receive [new gem]
wait 0.05 seconds
clear graphic effects
go to x: (((target) * 22) - 130) y: (((target) * 22) - 118)
show

when I receive [taken]
repeat 10
  change y by 3
  change [ghost] effect by 10
end
hide` },
      { name: 'Pixel', x: -130, y: -120, size: 42, costumes: ['pixel-idle', 'pixel-jump', 'pixel-hurt', 'pixel-cheer'], rot: 'left-right', sounds: ['Boing'], give: `
when green flag clicked
say []

when I receive [clear]
go to x: -130 y: -120
switch costume to [pixel-idle]

when I receive [run tests]
say [Testing 1, 5 and 12 steps.] for 3 seconds

when I receive [won]
switch costume to [pixel-cheer]
say (join (join [5 gems with ] (tries)) [ tries!])`, code: `
when I receive [climb]
climb (last) steps
if <not <(steps) = (target)>> then
  switch costume to [pixel-hurt]
  if <(steps) < (target)> then
    say [Too few steps!] for 1 seconds
  else
    say [Too many steps!] for 1 seconds
  end
end

define climb (count) steps
repeat (count)
  switch costume to [pixel-jump]
  start sound [Boing]
  glide 0.06 secs to x: ((x position) + 11) y: ((y position) + 30)
  glide 0.06 secs to x: ((x position) + 11) y: ((y position) - 8)
  switch costume to [pixel-idle]
  wait 0.03 seconds
end` },
      lamp44(1, 164), lamp44(2, 192), lamp44(3, 220), label44('1', 0, 164), label44('5', 1, 192), label44('1', 2, 214), label44('2', 3, 226),
      { name: 'Run', from: 'Tag', costumes: ['run'], x: 192, y: 20, size: 82, give: 'when this sprite clicked\nbroadcast [run tests]' },
      { name: 'Bug', from: 'Cell', costumes: ['bug'], x: 170, y: -22, size: 92 },
      { name: 'Bug Switch', from: 'Lever', x: 210, y: -22, size: 76, give: `
when green flag clicked
switch costume to [off]

when this sprite clicked
if <(state) = [choose]> then
  set [bug] to (1 - (bug))
  switch costume to ((bug) + 1)
end` }
    ],
    steps: [
      { title: 'Stack one column', do: 'A block with two inputs stacks crates on top of each other. Each clone counts one more in crates. Test it alone with 3 crates in column 2.', code: 'go to x: (((number) * 22) - 130) y: (((row) * 22) - 150)\ncreate clone of [myself]' },
      { title: 'Build the stairs', do: 'Column 1 gets 1 crate, column 2 gets 2, and so on. The number of repeats decides everything. With bug set to 1, the last column is missing.', code: 'repeat ((count) - (bug))' },
      { title: 'Climb', do: 'Pixel hops once for every column and tells you if the stairs were too short or too long.' },
      { title: 'Choose and check', do: 'Arrow keys change steps from 1 to 12. Space builds, climbs and compares steps with target. Five gems win.' },
      { title: 'A self-test', do: 'Think first: 5 steps need 1 + 2 + 3 + 4 + 5 = 15 crates. The test builds, counts and writes pass or fail into results.', code: 'if <(crates) = (((count) * ((count) + 1)) / 2)> then\n  add [pass] to [results]\nend' },
      { title: 'Test the edges', do: 'Run it with 1, 5 and 12: the smallest, one in the middle, the largest. Then flip the bug switch. All three lamps must turn red.' }
    ],
    hints: ['Off by one? Say the loop out loud with 1 step. How many crates must be there?', 'Crates pile up? Old clones have an id above 0. They must go before new ones come.', 'Put the counters into fast blocks, so no other script changes them half way.'],
    extra: ['Add a test with 0 steps. What should happen?', 'Add a second bug: columns that are one crate too high. Does your test find it?', 'Build stairs that go up and down again.'],
    play: [['is', '(window.r44 ??= Math.random, Math.random = () => 0.5, true)', ''], ['flag'], ['wait', 0.2], ['is', 'v("target") === 7 && v("steps") === 3 && s("Gem").visible && clones("Crate") === 0', 'a gem waits'], ['key', 'up arrow', 0.05], ['is', 'v("steps") === 4', 'choose'], ['key', 'space', 0.1], ['wait', 0.2], ['is', 'clones("Crate") === 10', '4 steps are 10 crates'], ['wait', 3.2], ['is', 'v("gems") === 0 && v("state") === "choose" && clones("Crate") === 0', 'too short: try again'], ['set', 'steps', 7], ['key', 'space', 0.1], ['wait', 1.5], ['wait', 1.4], ['is', 'v("gems") === 1 && v("tries") === 2', 'the right number gets the gem'], ['set', 'gems', 4], ['wait', 0.2], ['click', 'Run'], ['wait', 3.6], ['is', 'l("results").join() === "pass,pass,pass" && s("Test Lamp 3").costume === "green" && v("state") === "choose"', 'three tests pass'], ['click', 'Bug Switch'], ['click', 'Run'], ['wait', 2.4], ['is', 'v("crates") === 66', '12 steps with the bug'], ['wait', 1.2], ['is', 'l("results").join() === "fail,fail,fail" && s("Test Lamp 1").costume === "red"', 'the test finds the bug'], ['click', 'Bug Switch'], ['set', 'target', 12], ['put', 'Gem', 134, 146], ['set', 'steps', 12], ['key', 'space', 0.1], ['wait', 1.7], ['shot'], ['wait', 2.4], ['is', 'v("state") === "won" && s("Pixel").saying.includes("tries")', 'five gems win'], ['flag'], ['wait', 0.3], ['is', 'v("gems") === 0 && clones("Crate") === 0 && l("results").length === 0 && s("Pixel").x === -130 && s("Test Lamp 1").costume === "off"', 'the flag starts clean'], ['is', '(Math.random = window.r44, true)', '']]
  },
  tough: {
    title: 'Glitch Hunter', story: 'Four glitches haunt the woods: Racer, Copycat, Doubler and One-Off. Each has a trap in the code. Build all four parts the right way and the self-tests will chase them off.', how: 'Space runs the four tests. B breaks the code on purpose, so you can see the tests fail.',
    backdrops: ['Woods'], vars: { bugs: 0, box: 0, run: 0, ticks: 0, sum: 0, passed: 0, testing: 0, names: '', i: 0 }, lists: { report: [], coins: [1, 2, 3, 4, 5], ids: [] }, show: ['bugs', 'passed'],
    sprites: [
      { name: 'Racer', from: 'Ghost', x: -165, y: 45, size: 62, costume: 'ghost-a', code: `
when green flag clicked
come back

when I receive [reset lab]
come back

define come back
clear graphic effects
switch costume to [ghost-a]
go to x: -165 y: 45
show

when I receive [fetch box]
wait 0.3 seconds
set [box] to 7

when I receive [caught 1]
switch costume to [ghost-c]
repeat 10
  change y by 4
  change [ghost] effect by 8
end` },
      { name: 'Copycat', from: 'Ghost', x: -55, y: 45, size: 62, costume: 'ghost-b', vars: { id: 0 }, code: `
when green flag clicked
come back

when I receive [reset lab]
come back

define come back
clear graphic effects
set [id] to 0
switch costume to [ghost-b]
go to x: -55 y: 45
set size to 62 %
show

when I receive [make copies]
if <(id) = 0> then
  repeat 5
    change [id] by 1
    create clone of [myself]
  end
  set [id] to 0
end

when I start as a clone
set size to 25 %
go to x: (((id) * 24) - 127) y: -5

when I receive [copies report]
if <(id) > 0> then
  if <(bugs) = 1> then
    add (i) to [ids]
  else
    add (id) to [ids]
  end
  wait 0.3 seconds
  delete this clone
end

when I receive [caught 2]
switch costume to [ghost-c]
repeat 10
  change y by 4
  change [ghost] effect by 8
end` },
      { name: 'Doubler', from: 'Ghost', x: 55, y: 45, size: 62, costume: 'ghost-a', code: `
when green flag clicked
come back

when I receive [reset lab]
come back

define come back
clear graphic effects
switch costume to [ghost-a]
go to x: 55 y: 45
show

when I receive [start ticker]
change [run] by 1
tick loop (run)

when I receive [start again]
if <(bugs) = 0> then
  change [run] by 1
end
tick loop (run)

define tick loop (mine)
repeat until <not <(mine) = (run)>>
  change [ticks] by 1
  wait 0.1 seconds
end

when I receive [caught 3]
switch costume to [ghost-c]
repeat 10
  change y by 4
  change [ghost] effect by 8
end` },
      { name: 'One-Off', from: 'Ghost', x: 165, y: 45, size: 62, costume: 'ghost-b', code: `
when green flag clicked
come back

when I receive [reset lab]
come back

define come back
clear graphic effects
switch costume to [ghost-b]
go to x: 165 y: 45
show

when I receive [add coins]
set [sum] to 0
set [i] to 0
repeat ((length of [coins]) - (bugs))
  change [i] by 1
  change [sum] by (item (i) of [coins])
end

when I receive [caught 4]
switch costume to [ghost-c]
repeat 10
  change y by 4
  change [ghost] effect by 8
end` },
      { name: 'Lamp', from: 'Button1', x: -165, y: -45, size: 38, visible: false, vars: { n: 0 }, code: `
when green flag clicked
hide
set [n] to 0
repeat 4
  change [n] by 1
  create clone of [myself]
end
set [n] to 0

when I start as a clone
go to x: (((n) * 110) - 275) y: -45
show
forever
  if <(length of [report]) < (n)> then
    set [brightness] effect to -40
    set [ghost] effect to 50
  else
    set [ghost] effect to 0
    set [brightness] effect to 0
    if <(item (n) of [report]) contains [pass] ?> then
      set [color] effect to 0
    else
      set [color] effect to -70
    end
  end
end` },
      { name: 'Hunter', from: 'Wizard Girl', x: 0, y: -118, size: 48, sounds: ['Win', 'Oops', 'Collect'], code: `
when green flag clicked
set [bugs] to 0
set [testing] to 0
set [passed] to 0
set [run] to 0
delete all of [report]
say [Press space to test]

when [space] key pressed
if <(testing) = 0> then
  run all tests
end

when [b] key pressed
if <(testing) = 0> then
  set [bugs] to ((1) - (bugs))
  if <(bugs) = 1> then
    say [The code is broken now. Test it!]
  else
    say [The code is fixed. Test it!]
  end
end

define run all tests
set [testing] to 1
set [passed] to 0
delete all of [report]
broadcast [reset lab] and wait
test race
test scope
test loops
test count
set [testing] to 0
if <(passed) = 4> then
  start sound [Win]
  say [All 4 tests pass. No glitches left!]
else
  start sound [Oops]
  say (join (passed) [ of 4 tests pass. Keep hunting.])
end

define test race
say [Test 1: who is first?]
set [box] to 0
if <(bugs) = 1> then
  broadcast [fetch box]
else
  broadcast [fetch box] and wait
end
check 1 [Race] (box) 7

define test scope
say [Test 2: whose number is it?]
delete all of [ids]
broadcast [make copies] and wait
set [i] to 5
broadcast [copies report] and wait
set [names] to []
set [i] to 0
repeat 5
  change [i] by 1
  if <[ids] contains (i) ?> then
    set [names] to (join (names) (i))
  end
end
check 2 [Scope] (names) 12345

define test loops
say [Test 3: how many loops run?]
set [ticks] to 0
broadcast [start ticker]
broadcast [start again]
wait 1 seconds
change [run] by 1
check 3 [Loops] <(ticks) < 14> <(1) = 1>

define test count
say [Test 4: is the last one in?]
broadcast [add coins] and wait
check 4 [Count] (sum) 15

define check (number) (name) (got) (wanted)
if <(got) = (wanted)> then
  add (join (name) [: pass]) to [report]
  change [passed] by 1
  start sound [Collect]
  if <(number) = 1> then
    broadcast [caught 1]
  end
  if <(number) = 2> then
    broadcast [caught 2]
  end
  if <(number) = 3> then
    broadcast [caught 3]
  end
  if <(number) = 4> then
    broadcast [caught 4]
  end
else
  add (join (name) [: FAIL]) to [report]
  start sound [Oops]
end
wait 0.6 seconds` }
    ],
    steps: [
      { title: 'Write the checker first', do: 'Make check with number, name, got and wanted. It adds pass or FAIL to the list report and counts the passes.', code: 'define check (number) (name) (got) (wanted)\nif <(got) = (wanted)> then\n  add (join (name) [: pass]) to [report]\nelse\n  add (join (name) [: FAIL]) to [report]\nend' },
      { title: 'Trap 1: the race', do: 'Racer needs 0.3 seconds to put 7 in the box. Fetch it with broadcast and wait, then check that box is 7.' },
      { title: 'Trap 2: the scope', do: 'Copycat makes 5 clones. Each adds its own id to a list. The test wants to find 1, 2, 3, 4 and 5.' },
      { title: 'Trap 3: two loops', do: 'Doubler gets two start messages. Each start takes a new run number, and an old loop stops when the number changes. In one second there may be only about 10 ticks.' },
      { title: 'Trap 4: off by one', do: 'One-Off adds up 5 coins. The sum must be 15, so the last coin has to be in it.' },
      { title: 'Run them all', do: 'Space runs the four tests one after another. A lamp turns green for each pass, and the ghost floats off.' },
      { title: 'Prove that the tests can fail', do: 'B switches the wrong versions on. Run the tests again and look for four FAILs.' }
    ],
    hints: ['If test 1 fails, the box is read too early. Do not add a wait. Let the message finish.', 'If all clones report the same number, id is a variable for all sprites.', 'About 20 ticks in one second means that two loops are running. Both must use the run number.'],
    play: [['wait', 0.2], ['is', 'clones("Lamp") === 4 && l("report").length === 0', 'four dark lamps'], ['key', 'space'], ['wait', 1], ['is', 'v("box") === 7 && l("report")[0] === "Race: pass"', 'the race is fixed'], ['key', 'space'], ['wait', 1.4], ['shot'], ['wait', 5], ['is', 'v("passed") === 4 && l("report").length === 4', 'all four pass, also when space is pressed twice'], ['is', 'l("report").every((r) => r.endsWith("pass"))', 'the report says pass'], ['is', 's("Hunter").saying.startsWith("All 4") && s("Racer").ghost > 70', 'the ghosts float off'], ['is', 'clones("Copycat") === 0', 'clones are gone'], ['key', 'b'], ['is', 'v("bugs") === 1', 'break it on purpose'], ['key', 'space'], ['wait', 7.5], ['is', 'v("passed") === 0 && l("report").every((r) => r.endsWith("FAIL"))', 'the tests can fail'], ['is', 's("Racer").ghost === 0', 'the ghosts are back'], ['key', 'b'], ['key', 'space'], ['wait', 7.5], ['is', 'v("passed") === 4', 'fixed again'], ['flag'], ['wait', 0.2], ['is', 'v("bugs") === 0 && v("passed") === 0 && l("report").length === 0 && clones("Lamp") === 4', 'resets']]
  },
  questions: [
    { l: 1, q: 'What is a race condition?', a: ['The result depends on which script is faster', 'A game in which two cars race', 'A loop that never ends', 'A variable with a wrong name'], why: 'When two scripts run at once, the order may change from run to run.' },
    { l: 1, q: 'Each clone needs its own speed. Which kind of variable do you make?', a: ['For this sprite only', 'For all sprites', 'A list for all sprites', 'A cloud variable'], why: 'Then every clone carries its own copy.' },
    { l: 1, q: 'What is an off by one bug?', a: ['One round too many or too few', 'One sprite that is hidden', 'A game for one player', 'One missing sound'], why: 'It often hides in the first or the last round of a loop.' },
    { l: 1, q: 'What does a self-test compare?', a: ['The value you got and the value you wanted', 'The size of two sprites', 'Two different games', 'The first and the last costume'], why: 'If both are equal, the test passes.' },
    { l: 2, q: 'The Helper needs 1 second to set total to 20. What does this say?', code: 'set [total] to 0\nbroadcast [add up]\nsay (total)', a: ['0', '20', '1', 'Nothing'], why: 'A plain broadcast does not wait, so total is read before the helper is done.' },
    { l: 2, q: 'Which one change makes the last script say 20?', code: 'set [total] to 0\nbroadcast [add up]\nsay (total)', a: ['Use broadcast and wait', 'Say total twice', 'Set total to 20 at the start', 'Put say in a forever loop with hide'], why: 'broadcast and wait goes on only when all receivers have finished.' },
    { l: 2, q: 'A fence has 9 posts with 2 meters between neighbors. How long is it?', code: 'set [posts] to 9\nset [length] to (((posts) - 1) * 2)', prove: ['v("length")'], a: ['16', '18', '20', '9'], why: '9 posts have 8 gaps, and 8 times 2 is 16.' },
    { l: 2, q: 'What is the sum here?', code: 'delete all of [coins]\nadd 5 to [coins]\nadd 10 to [coins]\nadd 20 to [coins]\nset [sum] to 0\nset [i] to 0\nrepeat (length of [coins])\n  change [sum] by (item (i) of [coins])\n  change [i] by 1\nend', prove: ['v("sum")'], a: ['15', '35', '30', '20'], why: 'i is 0, 1 and 2. Item 0 is empty and item 3 is never read, so 20 is missing.' },
    { l: 2, q: 'A forever loop moves the enemy by 3. It is started from two different scripts. What do you see?', a: ['The enemy moves at double speed', 'The enemy stands still', 'The enemy moves at normal speed', 'Scratch shows an error'], why: 'Both loops run, and each one adds 3.' },
    { l: 3, q: 'How many times is ticks changed after run becomes 2?', code: 'when green flag clicked\nset [ticks] to 0\nset [run] to 2\ntick loop 1\ntick loop 2\n\ndefine tick loop (mine)\nrepeat until <<not <(mine) = (run)>> or <(ticks) = 3>>\n  change [ticks] by 1\nend', prove: ['v("ticks")'], a: ['3', '6', '0', '1'], why: 'The loop with number 1 ends at once. Only the loop with number 2 counts, up to 3.' },
    { l: 3, q: 'A test always says pass, even with broken code. What is wrong with it?', code: 'set [wanted] to (score)\nif <(score) = (wanted)> then\n  say [pass]\nelse\n  say [FAIL]\nend', a: ['It compares the score with itself', 'It should say FAIL in both parts', 'The score must be a list, not a number', 'It should run twice in a row'], why: 'The wanted value must be known before the code runs, not copied from the result.' },
    { l: 3, q: 'A bug appears only sometimes. What should you do first?', a: ['Find steps that make it happen every time', 'Change ten blocks and hope for the best', 'Start the whole project again from zero', 'Add a wait of one second to every script'], why: 'When you can reproduce it, you can test whether your fix really works.' },
    { l: 3, q: 'What does the sprite say?', code: 'when green flag clicked\nset [text] to []\ncheck ((2) + 2) 4\ncheck ((7) mod 2) 0\ncheck (round 2.6) 3\nsay (text)\n\ndefine check (got) (wanted)\nif <(got) = (wanted)> then\n  set [text] to (join (text) [P])\nelse\n  set [text] to (join (text) [F])\nend', prove: ['s("Cat").saying'], a: ['PFP', 'PPP', 'PFF', 'FPF'], why: '2 + 2 is 4. 7 mod 2 is 1, not 0. 2.6 is rounded to 3.' },
    { l: 3, q: 'Ten clones each say the variable n, and all of them say 10. Why?', code: 'when green flag clicked\nset [n] to 0\nrepeat 10\n  change [n] by 1\n  create clone of [myself]\nend\n\nwhen I start as a clone\nwait 1 seconds\nsay (n)', a: ['n is shared by all sprites', 'The clones wait for too long', 'The loop makes only one clone', 'say cannot show small numbers'], why: 'All clones read the same variable, and it ended at 10. Make n for this sprite only.' }
  ]
}
