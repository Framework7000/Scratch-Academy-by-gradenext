// heard() lists the note numbers that the music blocks really played
const EAR = (sprite) => `(() => { const find = Array.prototype.find; let t; Array.prototype.find = function (...a) { if (this[0]?.runtime) t = this[0]; return find.apply(this, a) }; s('${sprite}'); Array.prototype.find = find; const R = t.runtime, P = R._primitives; const play = P.music_playNoteForBeats; if (!play.ears) { P.music_playNoteForBeats = (a, u) => { if (!u.stackFrame.seen) { u.stackFrame.seen = 1; window.tune.push(Number(a.NOTE)) } return play(a, u) }; P.music_playNoteForBeats.ears = 1 } window.tune = []; window.heard = () => window.tune; R.targets.forEach((x) => x.blocks.resetCache()); return true })()`
// warm-up helpers
const jumpDie41 = (n) => ({ name: 'Jump ' + n, from: 'Die', costumes: ['die-' + n], x: 40 + n * 56, y: -112, size: 72, give: `
when this sprite clicked
set [size] to ${n}
broadcast [try]

when [${n}] key pressed
set [size] to ${n}
broadcast [try]` })
// end of warm-up helpers
export default {
  id: 'L2S41', title: 'Compose a piece', concept: 'Scales, form and melodies made by rules',
  goals: ['I can build a scale from a start note and a row of steps.', 'I can write rules that make a random melody sound right.', 'I can give a piece a form with a part that comes back.'],
  hook: 'Let a cat walk on a piano and you get noise. Let the cat walk only on certain keys, and only to a neighbor each time, and people will ask who wrote the song.',
  explain: [
    "A **scale** is a small set of notes that sound good together. A major scale starts on any note and goes up by 2, 2, 1, 2, 2, 2, 1. Store the notes in a list and say \"note 3 of the scale\" in place of a number.",
    "Pure random notes jump about. Good melodies mostly take **small steps**. So do not pick a new note. Pick a step from -2 to 2 and add it to the last place in the scale.",
    "A melody wants to come home. End each part on note 1 of the scale, the **home note**. The ear hears a full stop.",
    "**Form** is the order of the parts. In **A B A** the first part comes back after something new. To repeat a part exactly you must save it in a list, because a second random run would give other notes."
  ],
  why: 'Some games write their own music while you play. They follow rules like these, so the music stays fresh and still sounds right.',
  blocks: ['add () to []', 'item () of []', 'pick random () to ()', 'play note () for () beats', 'define () with inputs', 'delete () of []', 'length of []'],
  examples: [
    { title: 'Build a major scale', code: 'when green flag clicked\ndelete all of [scale]\nset [key] to 60\nset [i] to 0\nrepeat 8\n  add (key) to [scale]\n  change [i] by 1\n  change [key] by (letter (i) of [2212221])\nend', note: 'Change 60 and the whole scale moves to another start note.' },
    { title: 'A walk on the scale', code: 'when green flag clicked\nset [place] to 1\nrepeat 8\n  play note (item (place) of [scale]) for 0.5 beats\n  change [place] by (pick random -2 to 2)\n  if <(place) < 1> then\n    set [place] to 1\n  end\n  if <(place) > 8> then\n    set [place] to 8\n  end\nend', note: 'Small steps and two fences keep the tune on the scale.' },
    { title: 'Form with one block', code: 'when green flag clicked\nplay part 1\nplay part 2\nplay part 1\n\ndefine play part (n)\nif <(n) = 1> then\n  play note 60 for 1 beats\nelse\n  play note 67 for 1 beats\nend', note: 'Three calls make A B A.' }
  ],
  vocab: ['Scale: a row of notes that belong together.', 'Home note: the note where a melody sounds finished.', 'Interval: how far it is from one note to the next.', 'Form: the order of the parts in a piece.', 'Chorus: the part that comes back.'],
  teach: ['Play 60, 62, 64, 65, 67, 69, 71 and stop. Everybody wants the last note. Play 72 and talk about home.', 'Run a melody of pure random notes from 48 to 84, then one that walks on a scale. Vote for the better one.', 'Stop a tune on note 2, then on note 1. Ask which one sounds finished.', 'Play A, B and A again with a saved list. Then make A new each time. Ask who can hum the chorus.'],
  watch: ['The place runs below 1 or past the end of the list, and the note becomes empty. Add the two fences.', 'The chorus is composed again and not read from the list, so it is a new tune each time.', 'The scale list grows on every run because it was not emptied first.'],
  ask: ['Why pick a step and not a note? Small steps sound like a melody, big random jumps do not.', 'What makes a part sound finished? It ends on the home note.', 'How can a chorus come back exactly? Save its notes in a list and play the list again.'],
  support: 'Use a scale with five notes: 60, 62, 64, 67, 69. Nearly every order of them sounds fine.',
  stretch: 'Add a rhythm list next to the notes, so that some notes last twice as long.',
  homework: 'Write a melody with 8 numbers from 1 to 8. Take small steps and end on 1. Bring it to class to play.',
  easy: {
    title: 'Climb by Ear', story: 'A scale is a staircase, but its steps are not all the same size. Pixel must jump exactly as far as the next note. On the third staircase the lights are off, and only your ears can help.', how: 'First listen to the scale. Then press 1, 2 or 3 or click a die: jump 1, 2 or 3 half steps up. A wrong jump falls down to the start.',
    backdrops: ['Soft Night'], vars: { level: 1, place: 1, size: 0, falls: 0, lit: 0, i: 0, state: 'listen' }, lists: { 'scale steps': ['2212221', '2122122', '22323'], tunes: ['13586531', '15385315', '12356531'], notes: [] }, show: [{ name: 'level', x: 6, y: 6 }, { name: 'falls', x: 6, y: 34 }],
    stage: { code: `
when green flag clicked
set tempo to 60
set [falls] to 0
set [level] to 1
broadcast [new level]

when I receive [new level]
set [state] to [listen]
set [place] to 1
build notes from (item (level) of [scale steps])
broadcast [stairs]
wait 0.6 seconds
set [i] to 1
repeat (length of [notes])
  sing note number (i) for 0.35
  change [i] by 1
end
set [state] to [climb]

define build notes from (steps) :: fast
delete all of [notes]
add 60 to [notes]
set [i] to 1
repeat (length of (steps))
  add ((item (i) of [notes]) + (letter (i) of (steps))) to [notes]
  change [i] by 1
end

define sing note number (n) for (beats)
set [lit] to (n)
broadcast [look]
play note (item (n) of [notes]) for (beats) beats
set [lit] to 0
broadcast [look]

when I receive [try]
if <(state) = [climb]> then
  set [state] to [jump]
  if <(size) = ((item ((place) + 1) of [notes]) - (item (place) of [notes]))> then
    change [place] by 1
    broadcast [hop]
    sing note number (place) for 0.3
    if <(place) = (length of [notes])> then
      broadcast [top]
    else
      set [state] to [climb]
    end
  else
    change [falls] by 1
    broadcast [fall]
    play note ((item (place) of [notes]) + (size)) for 0.2 beats
    play note 48 for 0.4 beats
    set [place] to 1
    broadcast [look]
    set [state] to [climb]
  end
end

when I receive [top]
set [state] to [tune]
wait 0.3 seconds
set [i] to 1
repeat (length of (item (level) of [tunes]))
  sing note number (letter (i) of (item (level) of [tunes])) for 0.3
  change [i] by 1
end
if <(level) < 3> then
  change [level] by 1
  broadcast [new level]
else
  set [state] to [done]
  broadcast [the end]
end` },
    sprites: [
      { name: 'Grass', from: 'Ground Strip', costumes: ['grass'], x: 0, y: -168 },
      { name: 'Stair', from: 'Stack Ring', costumes: ['ring-1'], x: -190, y: -115, size: 86, vars: { id: 0 }, give: `
when green flag clicked
hide

when I start as a clone
go to x: (((id) * 54) - 244) y: ((((item (id) of [notes]) - 60) * 16) - 115)
set [color] effect to ((id) * 22)
show`, code: `
when I receive [stairs]
if <(id) > 0> then
  delete this clone
end
set [id] to 1
repeat (length of [notes])
  create clone of [myself]
  change [id] by 1
end
set [id] to 0
broadcast [look]

when I receive [look]
if <(id) > 0> then
  if <(lit) = (id)> then
    set [brightness] effect to 45
  else
    set [brightness] effect to 0
  end
  if <<(level) = 3> and <(id) > (place)>> then
    set [ghost] effect to 100
  else
    set [ghost] effect to 0
  end
end` },
      jumpDie41(1), jumpDie41(2), jumpDie41(3),
      { name: 'Medal', x: 0, y: 60, size: 40, visible: false, costumes: ['gold', 'silver', 'bronze'], code: `
when green flag clicked
hide

when I receive [the end]
switch costume to [gold]
if <(falls) > 0> then
  switch costume to [silver]
end
if <(falls) > 4> then
  switch costume to [bronze]
end
set size to 40 %
show
repeat 15
  change size by 14
  turn right 24 degrees
end` },
      { name: 'Pixel', x: -190, y: -80, size: 55, costumes: ['pixel-idle', 'pixel-jump', 'pixel-hurt', 'pixel-cheer'], rot: "don't rotate", give: `
when I receive [new level]
switch costume to [pixel-idle]
go to x: -190 y: -80
if <(level) = 3> then
  say [Lights off! Use your ears.] for 2.5 seconds
else
  say [Listen first. Then jump 1, 2 or 3.] for 2.5 seconds
end

when I receive [the end]
switch costume to [pixel-cheer]
say (join (join [Three scales, ] (falls)) [ falls!])`, code: `
when I receive [hop]
switch costume to [pixel-jump]
glide 0.12 secs to x: (((place) * 54) - 260) y: ((((item (place) of [notes]) - 60) * 16) - 40)
glide 0.1 secs to x: (((place) * 54) - 244) y: ((((item (place) of [notes]) - 60) * 16) - 80)
switch costume to [pixel-idle]

when I receive [fall]
switch costume to [pixel-hurt]
glide 0.15 secs to x: ((x position) + 25) y: ((y position) + 30)
glide 0.35 secs to x: (x position) y: -140
go to x: -190 y: -80
switch costume to [pixel-idle]

when I receive [top]
repeat 4
  switch costume to [pixel-cheer]
  change y by 10
  wait 0.25 seconds
  change y by -10
  wait 0.25 seconds
end` }
    ],
    steps: [
      { title: 'A scale is a list of steps', do: 'The text 2212221 holds the seven steps of a major scale. Start with note 60 and add one step after the other. The list notes gets eight notes.', code: 'add ((item (i) of [notes]) + (letter (i) of (steps))) to [notes]' },
      { title: 'Draw the staircase', do: 'Make one clone for each note. A clone stands higher when its note is higher, so big steps look big. Delete the old stairs first.' },
      { title: 'Sing and light up', do: 'Make the block sing note number (n). It lights stair n, plays its note and turns the light off again. Use it for the first listening.', code: 'set [lit] to (n)\nbroadcast [look]\nplay note (item (n) of [notes]) for (beats) beats' },
      { title: 'Right or wrong jump', do: 'The right size is the next note minus this note. If it fits, place grows and Pixel hops. If not, play the wrong note, count a fall and go back to place 1.', code: 'if <(size) = ((item ((place) + 1) of [notes]) - (item (place) of [notes]))> then\n  change [place] by 1\nend' },
      { title: 'A tune at the top', do: 'The digits in tunes say which stairs sing. Read them letter by letter. Then start the next level, or end the game after level 3.' },
      { title: 'Lights off', do: 'In level 3, stairs above Pixel get ghost 100. You must hear if the next note is near or far.' }
    ],
    hints: ['Stairs from the old scale are still there? Every clone has an id above 0 and must delete itself when stairs arrives.', 'Two jumps at once mix everything up. state must change to jump before the first note plays.', 'If the scale sounds strange, look at the list notes. It should start 60, 62, 64, 65.'],
    extra: ['Add a fourth scale with its own steps and tune.', 'Let the game start on a random note from 55 to 65.', 'Give one second chance before Pixel falls.'],
    play: [['is', EAR('Pixel'), 'listen'], ['flag'],['wait', 1], ['is', 'l("notes").join() === "60,62,64,65,67,69,71,72" && clones("Stair") === 8', 'a major scale becomes a staircase'], ['key', '2', 0.1], ['is', 'v("place") === 1', 'no jump while listening'], ['wait', 3], ['is', 'v("state") === "climb" && window.tune.slice(0, 8).join() === "60,62,64,65,67,69,71,72"', 'the scale is heard first'], ['key', '2', 0.1], ['wait', 0.5], ['click', 'Jump 2'], ['wait', 0.5], ['is', 'v("place") === 3 && v("falls") === 0 && s("Pixel").y === -16', 'right jumps climb'], ['key', '2', 0.1], ['wait', 1], ['is', 'v("place") === 1 && v("falls") === 1 && s("Pixel").y === -80', 'a wrong jump falls to the start'], ...[2, 2, 1, 2].flatMap((k) => [['key', String(k), 0.1], ['wait', 0.5]]), ['shot'], ...[2, 2, 1].flatMap((k) => [['key', String(k), 0.1], ['wait', 0.5]]), ['is', 'v("state") === "tune"', 'the top plays a tune'], ['wait', 3.4], ['is', 'v("level") === 2', 'level 2'], ['wait', 4], ...[2, 1, 2, 2, 1, 2, 2].flatMap((k) => [['key', String(k), 0.1], ['wait', 0.5]]), ['wait', 7], ['is', 'v("level") === 3 && clones("Stair") === 6 && all("Stair").filter((x) => x.ghost === 100).length === 5', 'level 3 hides the stairs'], ...[2, 2, 3, 2, 3].flatMap((k) => [['key', String(k), 0.1], ['wait', 0.5]]), ['wait', 4], ['is', 'v("state") === "done" && s("Medal").costume === "silver"', 'one fall is silver'], ['flag'], ['wait', 0.6], ['is', 'v("level") === 1 && v("falls") === 0 && clones("Stair") === 8 && !s("Medal").visible', 'starts again cleanly']]
  },
  tough: {
    title: 'Composer Robot', story: 'This robot writes a new song every time you ask. It follows three rules: small steps, stay on the scale, come home at the end of each part. Its chorus always comes back.', how: 'Space writes and plays a new song. P plays the same song again. Up and down arrows change the tempo.',
    backdrops: ['Space City 1'], vars: { place: 1, i: 0, playing: 0, speed: 140, form: 'A B C B', part: '', from: 0 }, lists: { scale: [60, 62, 64, 67, 69, 72, 74, 76], song: [] }, show: ['form', 'speed'],
    sprites: [
      { name: 'Note', from: 'Ball', x: -180, y: 0, size: 30, visible: false, vars: { n: 0 }, code: `
when I receive [show song]
if <(n) = 0> then
  hide
  draw notes
else
  delete this clone
end

when green flag clicked
hide
set [n] to 0

define draw notes :: fast
repeat (length of [song])
  change [n] by 1
  create clone of [myself]
end
set [n] to 0

when I start as a clone
go to x: (((((n) - 1) mod 16) * 26) - 195) y: (((item (n) of [song]) * 11) + ((60) - (([floor] of (((n) - 1) / 16)) * 95)))
if <<<(n) > 8> and <(n) < 17>> or <(n) > 24>> then
  set [color] effect to 130
end
if <<(n) > 16> and <(n) < 25>> then
  set [color] effect to 60
end
show

when I receive [sound]
if <(n) = (i)> then
  set size to 60 %
  repeat 5
    change size by -6
  end
end` },
      { name: 'Robot', from: 'Robot', x: 175, y: -115, size: 55, code: `
when green flag clicked
set [speed] to 140
set tempo to (speed)
set instrument to 17
set [playing] to 0
delete all of [song]
broadcast [show song]
say [Press space for a song]

when [space] key pressed
if <(playing) = 0> then
  compose
  broadcast [show song]
  broadcast [play]
end

when [p] key pressed
if <<(playing) = 0> and <(length of [song]) = 32>> then
  broadcast [play]
end

define compose :: fast
delete all of [song]
write part 1
write part 3
write part 5
copy part 9

define write part (home) :: fast
set [place] to (home)
repeat 7
  add (place) to [song]
  change [place] by (pick random -2 to 2)
  if <(place) < 1> then
    set [place] to 2
  end
  if <(place) > 8> then
    set [place] to 7
  end
end
if <(item (length of [song]) of [song]) > 3> then
  replace item (length of [song]) of [song] with 3
end
add 1 to [song]

define copy part (first) :: fast
set [from] to (first)
repeat 8
  add (item (from) of [song]) to [song]
  change [from] by 1
end

when I receive [play]
set [playing] to 1
set [i] to 0
repeat (length of [song])
  if <((i) mod 8) = 0> then
    set [part] to (letter ((((i) / 8) * 2) + 1) of (form))
    say (join [Part ] (part))
    next costume
  end
  change [i] by 1
  broadcast [sound]
  play note (item (item (i) of [song]) of [scale]) for 0.5 beats
end
say [Again? Press P]
set [playing] to 0

when [up arrow] key pressed
if <(speed) < 220> then
  change [speed] by 10
  set tempo to (speed)
end

when [down arrow] key pressed
if <(speed) > 80> then
  change [speed] by -10
  set tempo to (speed)
end` }
    ],
    steps: [
      { title: 'Choose a safe scale', do: 'The list scale has eight notes that all fit together. The song stores places from 1 to 8, not note numbers.' },
      { title: 'Write one part', do: 'Make write part. Start at home, add the place, then change it by a random step from -2 to 2. Do this 7 times.', code: 'add (place) to [song]\nchange [place] by (pick random -2 to 2)' },
      { title: 'Add fences and a landing', do: 'Turn back at 1 and 8. If the seventh note is too high, bring it down to 3, then finish on 1.' },
      { title: 'Repeat the chorus', do: 'Write the parts A, B and C. Then copy the 8 notes of B from the list to the end.', code: 'add (item (from) of [song]) to [song]\nchange [from] by 1' },
      { title: 'Play it', do: 'Go through the song. Look up the place in the scale and play that note for half a beat. Say the part every 8 notes.' },
      { title: 'Draw the score', do: 'Make one clone for each note. Its number decides x and row, its pitch decides y, its part decides the color.' },
      { title: 'Light the notes', do: 'On sound, the clone whose n equals i grows and shrinks back.' }
    ],
    hints: ['item (item i of song) of scale looks hard. Say it aloud: which place, then which note lives there.', 'If the chorus is different the second time, you composed it again. Copy it from the list.', 'Notes missing at the end? The place went past 8. Check both fences.'],
    play: [['is', EAR('Robot'), 'listen'], ['flag'], ['is', 'l("song").length === 0 && clones("Note") === 0', 'no song yet'], ['key', 'space'], ['wait', 0.5], ['is', 'l("song").length === 32 && clones("Note") === 32', '8 bars with 4 notes each'], ['is', 'l("song").every((q) => q >= 1 && q <= 8)', 'every note is on the scale'], ['is', '[7, 15, 23, 31].every((k) => l("song")[k] == 1)', 'every part comes home'], ['is', 'l("song").slice(8, 16).join() === l("song").slice(24, 32).join()', 'the chorus comes back exactly'], ['is', 'l("song").every((q, k) => k % 8 === 0 || k % 8 >= 6 || Math.abs(q - l("song")[k - 1]) <= 2)', 'small steps'], ['is', '(window.one = l("song").join()).length > 60', 'remember the song'], ['key', 'space'], ['is', 'l("song").join() === window.one', 'space cannot break a song that is playing'], ['wait', 2.2], ['shot'], ['wait', 6], ['is', 'v("playing") === 0 && heard().length === 32', 'plays all 32 notes'], ['is', 'heard().every((q, k) => q == l("scale")[l("song")[k] - 1])', 'plays what is written'], ['key', 'p'], ['wait', 1], ['is', 'v("playing") === 1 && l("song").join() === window.one', 'P plays the same song'], ['flag'], ['is', 'v("playing") === 0 && l("song").length === 0', 'starts fresh'], ['key', 'space'], ['wait', 0.3], ['is', 'clones("Note") === 32', 'and composes again']]
  },
  questions: [
    { l: 1, q: 'What is a scale?', a: ['A row of notes that fit together', 'The speed of the music', 'The number of instruments', 'A drum pattern of 8 steps'], why: 'Melodies are built from the notes of a scale.' },
    { l: 1, q: 'On which note does a melody sound finished?', a: ['The home note', 'The highest note', 'Any random note', 'The longest note'], why: 'Note 1 of the scale feels like a full stop.' },
    { l: 1, q: 'What does the form A B A mean?', a: ['The first part comes back at the end', 'Two parts play at the same time', 'The song has two notes', 'Every part is played twice'], why: 'A is played, then something new, then A again.' },
    { l: 1, q: 'Why save the chorus in a list?', a: ['To play exactly the same notes later', 'To make it louder', 'To change its tempo', 'To find its last note'], why: 'A new random run would give a different tune.' },
    { l: 2, q: 'The scale starts on 60 and steps up by 2, 2, 1. What is the fourth note?', code: 'set [key] to 60\nchange [key] by 2\nchange [key] by 2\nchange [key] by 1', prove: ['v("key")'], a: ['65', '64', '63', '67'], why: '60, 62, 64, 65.' },
    { l: 2, q: 'Which note is played?', code: 'set tempo to 240\ndelete all of [scale]\nadd 60 to [scale]\nadd 62 to [scale]\nadd 64 to [scale]\nadd 67 to [scale]\nadd 69 to [scale]\nset [place] to 2\nchange [place] by 2\nplay note (item (place) of [scale]) for 0.5 beats', proof: 'delete all of [scale]\nadd 60 to [scale]\nadd 62 to [scale]\nadd 64 to [scale]\nadd 67 to [scale]\nadd 69 to [scale]\nset [place] to 2\nchange [place] by 2\nset [heard] to (item (place) of [scale])', prove: ['v("heard")'], a: ['67', '64', '62', '4'], why: 'The place is 4, and item 4 of the scale is 67.' },
    { l: 2, q: 'Which way of choosing sounds most like a melody?', a: ['Add a step from -2 to 2 to the last place', 'Pick any note number from 21 to 108', 'Play the same note all the time', 'Pick only 1 or 8 by chance'], why: 'Small steps connect the notes, as a singer would.' },
    { l: 2, q: 'You want the same scale, but starting one octave higher. What do you change?', a: ['The start note, by 12', 'The row of steps, by 12', 'The tempo, by 12', 'The length of the list, by 12'], why: 'The steps stay the same, so only the first note must move up by 12.' },
    { l: 2, q: 'How many notes does the finished song have?', code: 'when green flag clicked\nset [notes] to 0\npart 8\npart 8\npart 4\npart 8\n\ndefine part (n)\nrepeat (n)\n  change [notes] by 1\nend', prove: ['v("notes")'], a: ['28', '4', '32', '20'], why: '8 plus 8 plus 4 plus 8 is 28.' },
    { l: 3, q: 'Sometimes a note is missing. Why?', code: 'change [place] by (pick random -2 to 2)\nplay note (item (place) of [scale]) for 0.5 beats', a: ['The place can leave the list', 'The step is too small to hear', 'The scale has too many notes', 'pick random cannot be negative'], why: 'Place 0 or 9 has no item in a list of 8, so there is no note to play.' },
    { l: 3, q: 'What does the sprite say?', code: 'delete all of [song]\nadd 3 to [song]\nadd 5 to [song]\nadd 1 to [song]\nset [from] to 1\nrepeat 3\n  add (item (from) of [song]) to [song]\n  change [from] by 1\nend\nsay (join (item 5 of [song]) (length of [song]))', prove: ['s("Cat").saying'], a: ['56', '53', '36', '16'], why: 'The song becomes 3, 5, 1, 3, 5, 1. Item 5 is 5 and the length is 6.' },
    { l: 3, q: 'The robot should write A B A, but the last A is different from the first. What is wrong?', code: 'when green flag clicked\nwrite part 1\nwrite part 3\nwrite part 1\n\ndefine write part (home)\nadd (home) to [song]\nadd (pick random 1 to 8) to [song]', a: ['It writes a new A and does not copy the old one', 'It should call the block with 3 both times', 'It has one part too many for this form', 'It needs a list for each single note'], why: 'The block uses random numbers, so each call gives another result. Copy the first notes instead.' },
    { l: 3, q: 'A walk starts at place 1. The fence sends a place below 1 to 2. What is the place at the end?', code: 'set [place] to 1\nrepeat 3\n  change [place] by -2\n  if <(place) < 1> then\n    set [place] to 2\n  end\nend', prove: ['v("place")'], a: ['2', '1', '-5', '0'], why: '1 becomes -1, then 2. Next 2 becomes 0, then 2. The same happens again.' },
    { l: 3, q: 'The song sounds right but dull: every note has the same length. What is the best next step?', a: ['Add a second list with a length for each note', 'Choose every note at random from all keys', 'Play the whole song twice as loud', 'Make the scale two notes shorter'], why: 'Rhythm gives a melody its shape. A list of beats can be read with the same counter.' }
  ]
}
