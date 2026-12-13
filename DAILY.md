# Adding a new day of questions

`index.html` is a Primary 3 English quiz published at
https://claude.ai/artifact/JSALGaS2yf7T44fVLr4HFW. A new day is added every morning.
Days live in the `DAYS` array at the top of the page's script. The page handles the rest itself:
opening on the newest day, the review of the previous day's mistakes, balanced answer positions,
saving progress and the final score.

## Steps

1. `git fetch origin claude/eloquent-noether-85yrin && git checkout claude/eloquent-noether-85yrin && git reset --hard FETCH_HEAD`
   (this branch only ever holds these daily commits).
2. Read the last two days in `index.html` and the topic log below. Write the next day:
   `label: "Day N"`, exactly 5 sets in this order, 10 questions each:
   1. **Grammar**, 2. **Vocabulary**, 3. **Prepositions & Connectors**,
   4. **Punctuation & Spelling**, 5. **Comprehension** (a `passage` with a title and 5 short paragraphs, then 10 questions on it).
3. Each question: `{ q, o: [4 choices], a: index of the right choice, e: explanation, t: tip }`.
   - Use `___` for the blank. Put the answer at any index; the page balances the positions.
   - Pitch it at Singapore Primary 3, with British spelling and local names, food and places.
   - `e`: 1–3 short sentences, written to the child ("you"). Say why the answer is right, and name the trap if a wrong choice is tempting.
   - `t`: one short line to remember, ideally a pattern (e.g. `in + month · on + date · at + clock time`).
   - Exactly one choice must be clearly right. Re-read every question for a second defensible answer and rewrite it if there is one.
   - Don't reuse a question from an earlier day. Re-test a topic with new sentences. About 2–3 questions a day should revisit earlier topics on purpose.
   - Comprehension: alternate stories and fact passages. Include at least one each of: a feelings or character question, word meaning in context, a "why" question, and a NOT, sequencing or main-idea question. Fact passages must be accurate.
4. Insert the new day object before the final `}];` of `DAYS`.
5. Run `node tools/validate.js` and fix anything it reports.
6. Publish with the Artifact tool: `file_path` `index.html`, `url` as above. Read the artifact first if this session hasn't. Leave out `capabilities` and `icon`.
7. Add the day's topics to the log below, commit `Add Day N`, and push to `claude/eloquent-noether-85yrin`.

## Topic log

- **Day 1**: present/past tense, is/are, -es plurals, mice, me/I, has eaten · weary, generous, timid, raise/rise, school of fish · in/on/at, into, but/so/because/or/although · capitals, because, ! ?, dog's, beach/beech, list commas, hear/here, February, speech marks · story: Rani's Lost Kite
- **Day 2**: waters, went, books…are (trap), am doing, sheep, mine, children, her, was cooking, seen · tiny, cowardly, slippery, swarm, rapidly, switch off, fragile, odd-one-out · through, in June/on 5 March/at 10 a.m., off, and, before · Monday capital, friend, I'm, their/there/they're, ponies, Wednesday, Yes, comma, asked "…?" · story: The Missing Lunch Box
- **Day 3**: bigger/highest/more difficult, every + has, practised, they/them, us, does, leaves, quickly · cluttered, depart, yell, careful/careless, bunch, gasped, sink, senses words, polite, gloomy · over, between/among, for/since, in, along, unless, when, However, and · October, beautiful, can't, blew/blue, tomatoes, girls', question vs statement, too/two/to, library, "…," said · story: Turbo the Class Pet
- **Day 4**: brought, will visit, didn't + verb, an orange, many/much, these, its/it's, threw, there is + uncountable, doesn't like · famished, defeat, gigantic, rescued, pride, deep, glance, unlock, silent, sprint · above, in a line, before/during/until, across/along, both…and, either…or, since = because · Aunt Mary, tomorrow, won't, sun/son, write/right, knives, It's, How kind…!, Ali, please, "…?" asked · fact passage: Otters in Our City
- **Day 5**: heard, they go, better, a uniform, hers, teeth, broke, already/yet, ago + past, there are · filthy, easy, frightened, kitten, applauded, baker, forget, dragged, rough, January · on the wall, opposite, from…to, arrive at/in, afraid of, good at, in case, after, while, even though · festivals, different, aren't, flour/flower, wear/where/were, monkeys, child's, polite request ., action list commas, split speech · story: The Sports Day Race
- **Day 6**: is eating, bought, heaviest, worse, could, there is + milk, everyone is, people, Kim and I, did + plain · soothed, expensive, cross, foal, disagree, title, miserable, bat (two meanings), slow, durian odd-one-out · inside, at night/in the afternoon, over, interested in, written by, neither…nor, so that, if, before · Mrs Tan, Saturday, hasn't, eight/ate, road/rode/rowed, dishes, Mr Lim's, ?, First, comma, "…!" shouted · fact passage: The Durian (incl. fact vs opinion)
- **Day 7**: brushes, caught, who/which (×2), more…than, wolves, will go, us, can + plain, hasn't finished yet · deserted, narrow, lovely, lamb, re- (rewrite), crept, compound words, generous, wings, colour odd-one-out · around, for, behind, near, proud of, until, as a result, as long as, on the other hand, unless · Sentosa Island, thought, we're/were, pair/pear, knew/new, lorries, pupils', What a…!, On Monday, comma, asked, "…?" · story: Lights Out
- **Day 8**: When/Where, cried, an honest man, them, was reading = past, some/any, swimming is, Mei and friends are, haven't been since · clear, late, whispered, duckling, -less (leafless), unreliable, team, light (two meanings), deafening, tools odd-one-out · through, on Saturday afternoon, in the water, hold on to, among, thankful for, therefore, before, as well as, not only…but also · Lim Wei Jie/Tampines, favourite, haven't, wait/weight, sail/sale, calves, school's, Wow…!, list of names, "…!" cried · fact passage: Busy Honeybees
- **Day 9**: left, noun, adjective, has lived since, both are, theirs, were playing, how much sugar, is trying, are going to visit · exhausted, cry, quick, tadpole, im- (impossible), librarian (-ian), bland, watch (two meanings), relieved, instruments odd-one-out · down, up, from…to, next to, sorry for, busy with, as soon as, so, whenever, however (contrast) · Singapore Zoo, believe, where's, hour/our, won/one, potatoes, men's, Do…?, No, comma, "We're…," said · story: The Blue Vase
- **Day 10**: verb, adverb, sun rises (facts), wrote, one of … has, was watching, women, an interesting, fastest, must · remote, loose, close, joey, mis- (misspell), punctual, waste, fly (two meanings), fragrant, big cats odd-one-out · at the traffic lights, under, on Christmas Day, belongs to, similar to, but, until, as = because, either…or, Then (sequence) · book title capitals, Christmas, they've, see/sea, tail/tale, loaves, bicycle's, I wonder… (full stop), Finally, comma, shouted, "…!" · fact passage: Where Does Rain Come From? (water cycle)
- **Day 11**: pronoun, geese, finished, flowers look, if…will, nobody knows, older, which (thing), they visit, have gone · curious, smooth, big, piglet, colourful, vanish, bark (two meanings), honest, thrilled, cutlery odd-one-out · above, live in, at the top, arrive in, apologise for, ready for, once, while (contrast), in case, First · National Day/August, beginning, I'd, hole/whole, roofs (exception), boys', Help!, Yesterday, comma, "…?" asked · story: The Brown Wallet
- **Day 12**: conjunction, news is, sewed, brother and sister are, has been raining, well vs good, fewer vs less, mustn't, your vs yours, deer · drowsy, empty, present, cub, pre- (preheat), limp, ring (two meanings), cheerful, bustling, Moon odd-one-out · on the shelf, through, on foot, by car, full of, kind to, even though, while, or = otherwise, however · Chinatown/Chinese New Year, surprise, didn't, threw/through, piece/peace, halves, neighbour's, How old…?, Mum, comma, "…," said · fact passage: Sea Turtles
- **Day 13**: preposition (word type), they wash, drew, if + present facts, somebody has, who, may + plain, better, you were, cities · devoured, weak, clever, kid (goat), over- (oversleep), obedient, rock (two meanings), apologise/boast, hilarious, baby-animal odd-one-out · into, in front of, since, fond of, laugh at, until, so, although…still, or, by the time · Science Centre, separate, who's/whose, where/wear/were, break/brake, shelves, children's, polite request ., list commas, "…!" cried · story: Grandma's New Phone
- **Day 14**: find the adjective, is raining, lost, each of … has, youngest, we have finished, a glass, faster than, its, Does she like…? · ecstatic, sell, litter, chick, in- (incorrect), steep, match (two meanings), stubborn, trembled, shapes odd-one-out · between, in the queue, on the 10th of June, good at, among, made by, unless, because, but, Finally · Raj/India, knowledge, you're/your, bear/bare, meet/meat, dresses, bird's, Where…?, After school comma, said, "…." · fact passage: The Giant Panda (incl. fact vs opinion)
