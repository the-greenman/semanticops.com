<!-- generated from source/ by scripts/source/build-source.mjs; do not edit -->
# SemanticOps: home

### Home

SRS is an open file format for knowledge that keeps changing: structured enough to analyse, open enough to grow, and readable by people and AI alike. This site is generated from the records of an SRS repository.


### Structured enough to analyse. Open enough to grow.

SRS is an open file format for knowledge that keeps changing: people read it as a document, agents work with it as data, and it is just a file you can take anywhere.

It is made for research and learning teams, programmes that learn across many cases, groups that govern themselves, and the engineers who build for them.


#### A story people can read

The small democracy story is a published page. Anyone can read its chapters and charts.


##### the published story


##### A published story, peeled back to the records it is made from.


#### Behind a sentence, a claim

A sentence on the page is drawn from a claim record. The page is rendered from the records, never the other way round.


##### 47 co-operative societies in 2000


##### rendered


#### Behind the claim, its evidence

The claim links to a quotation, and the quotation to the source it was taken from.


##### evidences


##### quotation


##### derived-from


##### source: Ekberg


#### Where it started

The chain ends in a dated note of what was said, kept as spoken.


##### a spoken note


##### derived-from


#### The layer underneath

The claim is a record of a type the group defined. The type and its fields travel in the same file, so a person and an agent read the same thing.


##### type: claim


##### statement


##### warrant


##### falsifier


##### a person reads the story


##### an agent reads the records


### Knowledge does not travel intact

The hard part is to transfer a complex unit of knowledge, intact, from one mind or system to another, or from one moment to the next. Not a file, not a message, not a row in a database.

A PDF holds a document's presentation intact as it travels. SRS holds its meaning intact. Share the file and the memory and the raw material behind it come too, so the next team, the next round or another organisation can build on what was learned.

Today we keep two copies: a document people can read and a database software can query. They drift apart, and the database usually lives on someone else's infrastructure. SRS keeps one copy, in a file you hold, that serves both.


### How one repository grew

μ.democracy is research into the craft that lets people act together to bring about change. Its repository started as a single statement of purpose and grew, layer by layer, into a published story with open data behind it.

First came the words: dated notes of what was said, by voice or in chat, with an AI's answers labelled as unchecked until the sources were found. Then conversations, sources with a warrant for how far each was checked, and quotations that say which words and where. Claims and arguments were built on those, essays were written from them, and comments tested each paragraph against the evidence.

Then the numbers: datasets in which every figure keeps its source, with a recorded rule for when sources disagree. From all of it came the [small democracy story](https://mudemocracy.org/small-democracy), whose charts and chapters are drawn from the same records.

Then the understanding changed. Markers became six capacities. The old names were kept, the data was graded again, and anything worked out from the old shape was marked for checking. Nothing was lost on the way. [Follow the research case](/patterns#research-case).


### Define what you need. The definitions travel with the data.

SRS does not ship a fixed schema. You define the types your work needs, when it needs them, and those definitions travel in the file beside the records that use them. Anyone who receives it, person or agent, receives the vocabulary needed to read it.

1. **Capture.** Start with notes, as said or written.
2. **Shape.** When a pattern emerges, define a type for it: a finding has a statement and its evidence; a decision has its reasons.
3. **Graduate.** Turn notes into records. The notes stay, linked to what was made from them.
4. **Link.** Connect sources, claims and decisions with named relations, such as `evidences`, `derived-from` and `supersedes`.
5. **Read two ways.** Documents for people, data for agents, from the same records.
6. **Share.** Pass your vocabulary on as a package, so another team can start from yours.

Types are versioned, so the vocabulary can change as the work does without breaking what was written under the old one.


### Open the example, in order of effort

Four ways in, from no install to an agent that keeps its own memory.

The people view of the sample is [meeting.md](/try/meeting.md).


### Open it in your browser

No install and no account: the sample opens in the browser editor, built on srs-web. The files stay on your device.

https://app.semanticops.com/?open=https://semanticops.com/try/meeting.srs


### Run the CLI

Install the srs engine with one line, unpack the sample, then check it and look around.

curl -fsSL https://engine.semanticops.com/install.sh | sh
srs archive unpack meeting.srs --target meeting
srs repo validate --repo meeting
srs repo map --repo meeting


### Point your agent at it

Give your agent /llms.txt to read, or start the MCP server so its writes go through the tools. A first question to ask it: every task that depends on the standup decision.

srs mcp serve --repo meeting


### Give your coding agent a memory

Install a skill that keeps your project's decisions, conventions and known traps in an SRS repository your agent reads and writes. The script writes only into .claude/skills/srs-memory/ in your project and prints the next steps.

curl -fsSLO https://skill.semanticops.com/srs-memory/install.sh
bash install.sh


### Read it, run it, argue with it

The standard is open and in a formation phase, so the useful contributions are early ones.

The specification, the reference engine, the browser editor and the VS Code extension are public on GitHub. Read the records, run `srs repo validate` on your own folder, and open an issue where the standard is unclear or wrong.

- [srs](https://github.com/the-greenman/srs): the specification
- [srs-rust](https://github.com/the-greenman/srs-rust): the reference engine and CLI
- [srs-web](https://github.com/the-greenman/srs-web): the browser editor
- [srs-vscode](https://github.com/the-greenman/srs-vscode): the VS Code extension

Tell us what types you defined: the vocabularies people build are the best evidence of what the standard needs.


