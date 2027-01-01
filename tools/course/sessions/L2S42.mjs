// warm-up helpers
const icon42 = (name, from, look, x, size) => ({ name, from, costumes: [look], x, y: -148, size })
// end of warm-up helpers
export default {
  id: 'L2S42', title: 'Game feel and juice', concept: 'Small reactions that make an action feel strong',
  goals: ['I can use easing so that things start fast and end softly.', 'I can add shake, particles and sound to one hit.', 'I can compare a game with and without effects by using a switch.'],
  hook: 'Press an elevator button that lights up, clicks and moves. Now press one that does nothing. Both call the elevator. Which one do you press five times because you are not sure?',
  explain: [
    "**Juice** is feedback that does not change the rules. The score is the same, but the player sees, hears and feels that something happened.",
    "**Easing** moves a value part of the way to a target on every pass: change size by ((target - size) * 0.3). Far away the steps are big, close by they are tiny. The end looks soft and natural.",
    "**Screen shake** is a random push left and right that gets smaller on every pass. **Particles** are small clones that fly off with their own speed, fall and fade. A **trail** is a clone left behind that fades away.",
    "Good juice fits the event. A small click needs a small bounce. Save the shake, the slow motion and the shower of particles for the big moment. And keep a **switch**, because some players feel sick when the screen shakes."
  ],
  why: 'Two games with the same rules can feel dead or alive. Studios spend weeks on the last tenth of a second of a jump or a hit.',
  blocks: ['change size by ()', 'change () effect by ()', 'create clone of ()', 'pick random () to ()', 'change [pitch] effect by ()', 'size', '() * ()'],
  examples: [
    { title: 'Ease to a target', code: 'when green flag clicked\nset [target] to 100\nforever\n  change size by (((target) - (size)) * (0.3))\nend\n\nwhen this sprite clicked\nset size to 60 %', note: 'A click makes it small in one blink. The loop brings it back softly.' },
    { title: 'A shake that dies out', code: 'when this sprite clicked\nset [shake] to 12\nrepeat until <(shake) < 1>\n  set x to (pick random ((0) - (shake)) to (shake))\n  set [shake] to ((shake) * (0.8))\nend\nset x to 0', note: 'The last block puts the sprite back in its exact place.' },
    { title: 'One particle', code: 'when I start as a clone\nset [up] to (pick random 4 to 9)\nset [side] to (pick random -6 to 6)\nshow\nrepeat 25\n  change x by (side)\n  change y by (up)\n  change [up] by -0.6\n  change [ghost] effect by 4\nend\ndelete this clone', note: 'up and side belong to this sprite only, so each clone flies its own way.' }
  ],
  vocab: ['Juice: extra feedback that makes an action feel good.', 'Easing: slowing down smoothly near the end.', 'Particle: a tiny picture that lives for a short time.', 'Hit pause: a very short stop at the moment of impact.'],
  teach: ['Act it out: hit a table silently, then with a loud thump, a jump back and a shout. Same hit, other story.', 'Take one button and add one effect at a time: sound, size, color, particles. After each step ask if it is better or too much.', 'Write the easing steps for 0 to 100 with one half each time: 50, 75, 87.5. Ask where it slows down.', 'Turn the switch off and on. Let a child explain which parts are rules and which are juice.'],
  watch: ['After a shake the sprite is a few steps off its place. Set x back when the shake ends.', 'Particles never delete themselves and the game gets slow. Every particle needs a last block: delete this clone.', 'So many effects run at once that the player cannot see the game. Keep the biggest ones for rare moments.'],
  ask: ['Does juice change the score? No, only how the action feels.', 'Why do eased steps get smaller? Each step is a part of the distance that is left.', 'Why offer an off switch? Shaking and flashing can make people feel unwell.'],
  support: 'Start with only a sound and a size change. Add the particles when these two work.',
  stretch: 'Add a combo: hits within one second make the pitch and the shake a little bigger each time.',
  homework: 'Watch one game or app for five minutes and list ten reactions that are only for feeling.',
  easy: {
    title: 'Rock Range', story: 'The same rocks, the same clicks, but four switches decide how a hit feels. Turn on sound, shake, squash and sparks one by one. Which one makes the biggest difference for you?', how: 'Click the rocks. A big rock needs three hits, a small one needs one. Click a switch for one effect, press J for all. 40 seconds, space plays again.',
    backdrops: ['Moon Valley'], vars: { state: 'play', points: 0, best: 0, 'time left': 40, shake: 0, 'shake x': 0, 'burst x': 0, 'burst y': 0, i: 0 }, lists: { juice: [0, 0, 0, 0] }, show: [{ name: 'points', x: 385, y: 6 }, { name: 'time left', x: 360, y: 34 }, { name: 'best', x: 385, y: 62 }],
    stage: { give: `
when green flag clicked
delete all of [juice]
repeat 4
  add 0 to [juice]
end
set [state] to [play]
broadcast [start]

when [space] key pressed
if <(state) = [over]> then
  set [state] to [play]
  broadcast [start]
end`, code: `
when I receive [start]
set [points] to 0
set [shake] to 0
set [time left] to 40
repeat 40
  wait 1 seconds
  change [time left] by -1
end
set [state] to [over]
if <(points) > (best)> then
  set [best] to (points)
end
broadcast [over]

when I receive [start]
repeat until <(state) = [over]>
  set [shake x] to (pick random (0 - (shake)) to (shake))
  set [shake] to ([floor] of ((shake) * 0.85))
end
set [shake x] to 0

when [j] key pressed
if <(item 1 of [juice]) = 0> then
  set all juice to 1
else
  set all juice to 0
end

define set all juice to (value) :: fast
set [i] to 1
repeat 4
  replace item (i) of [juice] with (value)
  change [i] by 1
end` },
    sprites: [
      { name: 'Hills', from: 'Hill Layer', costumes: ['dusk'], x: 0, y: -96, size: 106, code: 'when green flag clicked\nforever\n  set x to ((shake x) / 2)\nend' },
      { name: 'Rock', from: 'Space Rock', costumes: ['big', 'middle', 'small'], x: 60, y: 60, size: 85, rot: "don't rotate", vars: { id: 0, life: 3, speed: 3, place: 0 }, sounds: ['Crunch', 'Bonk'], give: `
when green flag clicked
set [id] to 0
hide`, code: `
when I receive [start]
if <(id) = 0> then
  repeat until <(state) = [over]>
    create clone of [myself]
    wait (pick random 0.5 to 1.1) seconds
  end
else
  delete this clone
end

when I start as a clone
set [id] to 1
switch costume to (pick random 1 to 3)
set [life] to (4 - (costume number))
set [speed] to ((costume number) + (pick random 0.5 to 1.5))
set [place] to -250
if <(pick random 1 to 2) = 1> then
  set [place] to 250
  set [speed] to (0 - (speed))
end
set y to (pick random -40 to 130)
show
repeat until <<([abs] of (place)) > 255> or <(state) = [over]>>
  change [place] by (speed)
  set x to ((place) + (shake x))
end
delete this clone

when this sprite clicked
change [life] by -1
if <(life) > 0> then
  feel the hit
else
  change [points] by (4 - (costume number))
  feel the crack
  delete this clone
end

define feel the hit
if <(item 1 of [juice]) = 1> then
  set [pitch] effect to ((costume number) * 60)
  start sound [Bonk]
end
if <(item 3 of [juice]) = 1> then
  squash and spring back
end

define squash and spring back
set size to 130 %
repeat 5
  change size by -14
end
repeat 5
  change size by 5
end

define feel the crack
if <(item 1 of [juice]) = 1> then
  start sound [Crunch]
end
if <(item 2 of [juice]) = 1> then
  set [shake] to 14
end
if <(item 4 of [juice]) = 1> then
  set [burst x] to (x position)
  set [burst y] to (y position)
  broadcast [burst]
end` },
      { name: 'Spark', costumes: ['star', 'dot', 'square'], x: -60, y: 90, size: 100, visible: false, vars: { 'speed y': 0, 'speed x': 0 }, code: `
when I receive [burst]
throw 10 sparks

define throw (count) sparks :: fast
repeat (count)
  create clone of [myself]
end

when I start as a clone
switch costume to (pick random 1 to 3)
go to x: (burst x) y: (burst y)
set [speed x] to (pick random -7.5 to 7.5)
set [speed y] to (pick random 2.5 to 10.5)
set size to (pick random 50 to 110) %
show
repeat 22
  change x by (speed x)
  change y by (speed y)
  change [speed y] by -0.8
  change [ghost] effect by 4.5
end
delete this clone` },
      { name: 'Ground', from: 'Ground Strip', costumes: ['moon'], x: 0, y: -150, size: 106, code: 'when green flag clicked\nforever\n  set x to (shake x)\nend' },
      icon42('Sound Icon', 'Picture Card', 'note', -206, 56), icon42('Shake Icon', 'Blast', 'blast-3', -86, 42), icon42('Squash Icon', 'Slime', 'slime-flat', 30, 66), icon42('Sparks Icon', 'Spark', 'star', 146, 150),
      { name: 'Switch', from: 'Lever', x: -156, y: -148, size: 95, vars: { id: 1 }, sounds: ['Pop'], give: `
when green flag clicked
set [id] to 1
go to x: -156 y: -148
repeat 3
  create clone of [myself]
  change [id] by 1
  change x by 118
end
forever
  switch costume to ((item (id) of [juice]) + 1)
end

when I start as a clone
forever
  switch costume to ((item (id) of [juice]) + 1)
end`, code: `
when this sprite clicked
start sound [Pop]
replace item (id) of [juice] with (1 - (item (id) of [juice]))` },
      { name: 'Aim', costumes: ['ring'], x: 60, y: 60, size: 85, give: `
when green flag clicked
forever
  go to [mouse-pointer]
end

when I receive [over]
say (join (points) [ points! Space plays again.])

when I receive [start]
say []` }
    ],
    steps: [
      { title: 'Rocks fly by', do: 'Each rock clone picks a costume. Big rocks have 3 lives and are slow, small ones have 1 life and are fast. A click takes one life, a cracked rock gives points.', code: 'set [life] to (4 - (costume number))' },
      { title: 'Four switches', do: 'The list juice has four items, 0 is off and 1 is on. A click on a switch turns its own item around: 1 minus the old value.', code: 'replace item (id) of [juice] with (1 - (item (id) of [juice]))' },
      { title: 'Sound and squash', do: 'Make the block feel the hit. It asks item 1 for the sound and item 3 for the squash. Small rocks sound higher.' },
      { title: 'Shake', do: 'A cracked rock sets shake to 14. The stage picks a random shake x between minus shake and shake, and makes shake smaller each time. Hills and ground set their x to shake x, rocks add it.', code: 'set [shake x] to (pick random (0 - (shake)) to (shake))\nset [shake] to ([floor] of ((shake) * 0.85))' },
      { title: 'Sparks', do: 'Save the place of the rock, then send burst. A fast block makes ten clones at once. They fly up, fall down with gravity and fade away.' },
      { title: 'Compare', do: 'Play three rounds: plain, one effect only, all four. Ask a friend to rank the effects from 1 to 4.' }
    ],
    hints: ['Sparks start in the wrong corner? Set burst x and burst y before you send burst.', 'If the shake never stops, floor is missing. Without it, shake gets small but never 0.', 'The rock vanishes without an effect? Call feel the crack before delete this clone.'],
    extra: ['Add a fifth effect: the picture freezes for 0.05 seconds on a crack.', 'Make the sound higher with every hit in a row.', 'Count the points of a plain and a juicy round and compare them.'],
    play: [['is', '(window.r42 ??= Math.random, Math.random = () => 0.4, true)', ''], ['flag'], ['wait', 1.2], ['is', 'clones("Rock") >= 1 && l("juice").join() === "0,0,0,0" && clones("Switch") === 3', 'a plain start'], ['click', 'Rock', 0], ['click', 'Rock', 0], ['is', 'v("points") === 2 && !played().includes("Crunch") && clones("Spark") === 0 && v("shake") === 0', 'plain: a middle rock breaks after two hits, silently'], ['click', 'Switch'], ['wait', 0.8], ['is', 'l("juice").join() === "0,0,0,1"', 'one switch, one effect'], ['click', 'Rock', 0], ['click', 'Rock', 0], ['is', 'clones("Spark") === 10 && v("shake") === 0', 'only sparks'], ['wait', 1], ['is', 'clones("Spark") === 0', 'sparks are gone'], ['key', 'j', 0.1], ['key', 'j', 0.1], ['is', 'l("juice").join() === "0,0,0,0" || l("juice").join() === "1,1,1,1"', 'J sets all'], ['set', 'points', 0], ['key', 'j', 0.1], ['is', '(l("juice").join() === "1,1,1,1") || (l("juice").splice(0, 4, 1, 1, 1, 1), true)', ''], ['wait', 0.5], ['is', '(Math.random = window.r42, true)', ''], ['wait', 3], ['click', 'Rock', 0], ['click', 'Rock', 0], ['click', 'Rock', 0], ['click', 'Rock', 1], ['click', 'Rock', 1], ['click', 'Rock', 1], ['shot'], ['is', 'played().includes("Crunch") && clones("Spark") > 9 && v("points") > 0', 'all effects together'], ['wait', 1.5], ['is', 'v("shake") === 0 && v("shake x") === 0', 'the shake ends'], ['wait', 35], ['is', 'v("state") === "over" && v("best") === v("points") && clones("Rock") === 0 && s("Aim").saying.includes("points")', 'the round ends'], ['key', 'space', 0.1], ['wait', 1], ['is', 'v("points") === 0 && v("state") === "play" && clones("Rock") >= 1 && v("time left") === 39', 'space plays again'], ['flag'], ['wait', 0.3], ['is', 'l("juice").join() === "0,0,0,0" && clones("Rock") <= 1 && clones("Switch") === 3', 'the flag starts plain']]
  },
  tough: {
    title: 'Smash Lab', story: 'In this lab a ball drops on a melon. Three hits burst it. Flip the juice switch and test the very same hit with and without effects.', how: 'Space drops the ball. J or a click on the switch turns the juice on and off.',
    backdrops: ['Spaceship'], vars: { hits: 0, smashed: 0, juice: 1, shake: 0, 'shake x': 0, time: 1, ready: 1, dents: 0, amount: 0 }, show: ['hits', 'smashed'],
    stage: { code: `
when green flag clicked
set [hits] to 0
set [smashed] to 0
set [juice] to 1
set [shake] to 0
set [time] to 1
forever
  if <(shake) > 0.5> then
    set [shake x] to (pick random ((0) - (shake)) to (shake))
    set [shake] to ((shake) * (0.85))
  else
    set [shake x] to 0
  end
end

when [j] key pressed
broadcast [flip switch]

when I receive [flip switch]
set [juice] to ((1) - (juice))
set [shake] to 0
set [time] to 1` },
    sprites: [
      { name: 'Melon', from: 'Watermelon', x: 0, y: -80, size: 200, sounds: ['Crunch', 'Bonk', 'Boom Cloud', 'Squish Pop'], code: `
when green flag clicked
new melon
forever
  set x to (shake x)
  if <(juice) = 1> then
    change size by (((200) - (size)) * (0.2))
    turn right (((90) - (direction)) * (0.2)) degrees
  end
end

define new melon
set [dents] to 0
switch costume to [watermelon-a]
clear graphic effects
clear sound effects
point in direction 90
set size to 200 %
show
set [ready] to 1

when I receive [hit]
change [hits] by 1
change [dents] by 1
if <(juice) = 1> then
  react
end
if <(dents) = 2> then
  switch costume to [watermelon-b]
end
if <(dents) = 3> then
  burst
end

define react
set size to 150 %
turn right (pick random -20 to 20) degrees
set [pitch] effect to ((dents) * 40)
start sound [Crunch]
set [shake] to ((dents) * 6)
set [amount] to ((dents) * 4)
broadcast [bits]

define burst
set [ready] to 0
change [smashed] by 1
if <(juice) = 1> then
  set [time] to 0.25
  start sound [Boom Cloud]
  set [amount] to 24
  broadcast [bits]
  repeat 4
    change size by 25
    change [ghost] effect by 25
  end
end
hide
wait 1 seconds
set [time] to 1
new melon` },
      { name: 'Bit', from: 'Watermelon', x: 0, y: -80, size: 22, visible: false, costume: 'watermelon-c', vars: { up: 0, side: 0, left: 0 }, code: `
when green flag clicked
hide

when I receive [bits]
if <(left) = 0> then
  throw bits
end

define throw bits :: fast
repeat (amount)
  create clone of [myself]
end

when I start as a clone
set [left] to 30
go to x: (pick random -40 to 40) y: (pick random -90 to -50)
point in direction (pick random 0 to 359)
set size to (pick random 25 to 50) %
set [up] to (pick random 5.0 to 13.0)
set [side] to (pick random -9.0 to 9.0)
show
repeat until <(left) < 1>
  change x by ((side) * (time))
  change y by ((up) * (time))
  change [up] by ((-0.7) * (time))
  turn right ((side) * (time)) degrees
  change [ghost] effect by ((3) * (time))
  change [left] by ((0) - (time))
end
delete this clone` },
      { name: 'Ball', from: 'Basketball', x: 0, y: 130, size: 110, sounds: ['Whiz'], vars: { fall: 0, copy: 0 }, code: `
when green flag clicked
go to x: 0 y: 130
set [copy] to 0
set [fall] to 0
clear graphic effects

when [space] key pressed
if <<(copy) = 0> and <<(ready) = 1> and <(y position) > 125>>> then
  drop
end

define drop
set [fall] to 0
repeat until <<touching [Melon] ?> or <(y position) < -60>>
  change [fall] by -1.6
  change y by (fall)
  if <(juice) = 1> then
    set [copy] to 1
    create clone of [myself]
    set [copy] to 0
  end
end
broadcast [hit]
if <(juice) = 1> then
  wait 0.06 seconds
  repeat until <(y position) > 129>
    change y by ((((131) - (y position)) * (0.2)) * (time))
    set x to (shake x)
  end
else
  repeat until <(y position) > 125>
    change y by 12
  end
end
go to x: 0 y: 130

when I start as a clone
go to [back] layer
set [ghost] effect to 50
repeat 6
  change [ghost] effect by 8
  change size by -8
end
delete this clone` },
      { name: 'Switch', from: 'Button2', x: 175, y: -140, size: 70, costume: 'button2-b', code: `
when green flag clicked
forever
  if <(juice) = 1> then
    switch costume to [button2-b]
    say [Juice is on]
  else
    switch costume to [button2-a]
    say [Juice is off]
  end
end

when this sprite clicked
broadcast [flip switch]` }
    ],
    steps: [
      { title: 'Rules first', do: 'Drop the ball with gravity until it touches the melon. Send hit. The melon counts hits and dents, and the third dent bursts it.' },
      { title: 'Make the switch', do: 'J flips juice between 1 and 0. The rules must work the same in both cases, so keep hits and smashed outside the juice tests.', code: 'set [juice] to ((1) - (juice))' },
      { title: 'React to a hit', do: 'Make react: shrink to 150, tilt a little, play a crunch with a higher pitch for each dent. A loop eases it all back.' },
      { title: 'Shake', do: 'The stage picks a random shake x that gets smaller on each pass. The melon and the ball add it to their place.', code: 'set [shake x] to (pick random ((0) - (shake)) to (shake))\nset [shake] to ((shake) * (0.85))' },
      { title: 'Throw the bits', do: 'Each clone gets its own up and side speed, falls, fades and deletes itself.' },
      { title: 'Leave a trail', do: 'While the ball falls it leaves clones that shrink and fade behind it.' },
      { title: 'Slow end', do: 'On the burst set time to 0.25. Every speed is multiplied by time, so the bits float for a second.' }
    ],
    hints: ['If the space key makes the trail clones fall too, they need a variable copy that tells them they are not the real ball.', 'When the score differs with the juice off, a rule block has slipped into an if juice part.', 'Bits that stay on the stage never reach delete this clone. Check that left really gets smaller.'],
    play: [['is', 'v("hits") === 0 && v("juice") === 1', 'starts with juice'], ['key', 'space'], ['wait', 0.2], ['is', 'clones("Ball") > 0', 'the ball leaves a trail'], ['wait', 0.25], ['is', 'v("hits") === 1 && clones("Bit") > 0', 'one hit throws bits'], ['wait', 2.4], ['is', 'v("hits") === 1 && clones("Bit") === 0 && clones("Ball") === 0 && s("Melon").x === 0', 'one drop is one hit and everything tidies up'], ['key', 'space'], ['wait', 0.42], ['shot'], ['wait', 1.2], ['is', 's("Melon").costume === "watermelon-b"', 'second dent opens it'], ['key', 'space'], ['wait', 0.55], ['is', 'v("time") === 0.25 && clones("Bit") > 15', 'slow motion at the burst'], ['wait', 2.5], ['is', 'v("smashed") === 1 && s("Melon").visible && v("dents") === 0 && v("time") === 1', 'a new melon arrives'], ['key', 'j'], ['is', 'v("juice") === 0 && s("Switch").saying === "Juice is off"', 'switch off'], ['key', 'space'], ['wait', 0.5], ['is', 'v("hits") === 4 && clones("Bit") === 0 && clones("Ball") === 0 && v("shake") < 1', 'the same hit without effects'], ['wait', 1], ['key', 'space'], ['wait', 1.5], ['key', 'space'], ['wait', 2.5], ['is', 'v("hits") === 6 && v("smashed") === 2', 'the rules are the same'], ['flag'], ['is', 'v("hits") === 0 && v("smashed") === 0 && v("juice") === 1 && s("Melon").visible', 'resets']]
  },
  questions: [
    { l: 1, q: 'What does juice change in a game?', a: ['How an action feels', 'How many points you get', 'How to win', 'How many levels there are'], why: 'Juice is feedback. The rules stay the same.' },
    { l: 1, q: 'What does easing do near the end of a move?', a: ['It slows down softly', 'It stops very suddenly', 'It speeds up', 'It turns around'], why: 'The steps shrink as the target gets closer.' },
    { l: 1, q: 'What is a particle in a game?', a: ['A tiny picture that lives for a short time', 'A player with one life', 'A very small level', 'A part of the score'], why: 'Sparks, dust and splashes are made of particles.' },
    { l: 1, q: 'Why should shake have an off switch?', a: ['It can make some players feel sick', 'It uses too many variables', 'It changes the score', 'It only works with a mouse'], why: 'A good game lets people turn off strong effects.' },
    { l: 2, q: 'The size is 100 and the target is 200. What is the size after 2 passes?', code: 'set [s] to 100\nset [target] to 200\nrepeat 2\n  change [s] by (((target) - (s)) * (0.5))\nend', prove: ['v("s")'], a: ['175', '200', '150', '125'], why: 'First half of 100 is added: 150. Then half of the 50 that are left: 175.' },
    { l: 2, q: 'How does this shake end?', code: 'set [shake] to 10\nrepeat until <(shake) < 1>\n  set x to (pick random ((0) - (shake)) to (shake))\n  set [shake] to ((shake) * (0.5))\nend', a: ['It fades until it stops', 'It gets wilder and wilder', 'It never stops', 'It stops after one push'], why: 'shake is halved on each pass, so the pushes get smaller.' },
    { l: 2, q: 'How strong is the shake after 3 passes?', code: 'set [shake] to 80\nrepeat 3\n  set [shake] to ((shake) / 2)\nend', prove: ['v("shake")'], a: ['10', '40', '20', '0'], why: '80, 40, 20, 10.' },
    { l: 2, q: 'All the particles fly the same way like one lump. Why?', code: 'when I receive [bits]\nset [side] to (pick random -9 to 9)\nrepeat 10\n  create clone of [myself]\nend', a: ['The speed is picked once, before cloning', 'There are too few clones to see', 'pick random cannot give a negative number', 'The clones were never shown'], why: 'Each clone copies the same side. Pick it in when I start as a clone.' },
    { l: 2, q: 'time is 0.25 for a moment. What does the player see?', code: 'change x by ((side) * (time))\nchange y by ((up) * (time))', a: ['Slow motion', 'The bits stand still', 'The bits fly 4 times as fast', 'The bits fall upward'], why: 'Every step is only a quarter as long.' },
    { l: 3, q: 'After many hits the target stands 30 steps too far left. What is missing?', code: 'when I receive [hit]\nrepeat 10\n  change x by (pick random -8 to 8)\nend', a: ['Set x back to its place at the end', 'A bigger random range for x', 'A wait at the start of the loop', 'More passes in the repeat loop'], why: 'Random pushes do not cancel out. Go back to the exact spot after the shake.' },
    { l: 3, q: 'How many particles are thrown in total by the three hits?', code: 'set [dents] to 0\nset [bits] to 0\nrepeat 3\n  change [dents] by 1\n  change [bits] by ((dents) * 4)\nend', prove: ['v("bits")'], a: ['24', '12', '36', '8'], why: '4 plus 8 plus 12 is 24. Each hit is stronger than the last.' },
    { l: 3, q: 'With the juice off, no points are counted. What is the mistake?', code: 'when I receive [hit]\nif <(juice) = 1> then\n  change [score] by 1\n  start sound [Pop]\n  set size to 80 %\nend', a: ['The score block is inside the juice test', 'The sound plays before the size changes', 'juice should be 2 when it is switched on', 'The message hit is sent too early'], why: 'Rules must run in both modes. Only effects belong inside the if.' },
    { l: 3, q: 'When does the value first come within 10 of the target?', code: 'set [s] to 0\nset [passes] to 0\nrepeat until <(s) > 90>\n  change [s] by (((100) - (s)) * (0.5))\n  change [passes] by 1\nend', prove: ['v("passes")'], a: ['4', '2', '10', '7'], why: '50, 75, 87.5, 93.75. The fourth pass goes over 90.' },
    { l: 3, q: 'A game shakes the screen, flashes and roars for every coin. Which change is best?', a: ['Small effects for coins, big ones for rare events', 'Even more effects for each single coin', 'The same effects, but twice as long each time', 'No feedback at all, for coins or for big events'], why: 'If everything is loud, nothing feels special. The size of the effect should match the event.' }
  ]
}
