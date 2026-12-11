<!-- generated from source/ by scripts/source/build-source.mjs; do not edit -->
# SemanticOps: home

### Home

SRS is an open file format for knowledge that keeps changing: structured enough to analyse, open enough to grow, and readable by people and AI alike. This site is generated from the records of an SRS repository.


### Structured enough to analyse. Open enough to grow.

SRS is an open file format for knowledge that keeps changing: people read it as a document, agents work with it as data, and it is just a file you can take anywhere.

It is made for research and learning teams, programmes that learn across many cases, groups that govern themselves, and the engineers who build for them.


#### A story people can read

The small democracy story is a published page. Anyone can read its chapters and charts.


#### Behind a sentence, a claim

A sentence on the page is drawn from a claim record. The page is rendered from the records, never the other way round.


#### Behind the claim, its evidence

The claim links to a quotation, and the quotation to the source it was taken from.


#### Where it started

The chain ends in a dated note of what was said, kept as spoken.


#### The layer underneath

The claim is a record of a type the group defined. The type and its fields travel in the same file, so a person and an agent read the same thing.


### Knowledge does not travel intact

The hard part is to transfer a complex unit of knowledge, intact, from one mind or system to another, or from one moment to the next.

Today we keep two copies: a document people can read and, somewhere else, the data software can query, in a spreadsheet, a tracker or a database. They drift apart, and the data usually lives on someone else's infrastructure. SRS keeps one copy, in a file you hold, that serves both.

A PDF holds a document's presentation intact as it travels. SRS holds its meaning intact. Share the file and the next team, the next round or another organisation can build on what was learned. [How it compares with markdown, wikis and linked data](/architecture#compared-with).


### A meeting note becomes a decision and two tasks

A team writes up its weekly planning meeting. From that note come a decision, with its reasons, and two tasks. Each task links to the decision, and the decision links back to the note, which is kept as written.

That is the whole method, and each piece has a name:

- **Note.** What was said or written, kept as it was.
- **Type.** The shape you give a kind of thing once a pattern emerges. Here a decision has a statement and its reasons. SRS does not ship a fixed schema: you define the types your work needs, when it needs them.
- **Record.** A note turned into a typed thing. The note stays, linked to what was made from it.
- **Relation.** A named link between two records, such as `depends-on` or `derived-from`.

People read the result as a document. Agents work with the same records as data. The types travel in the file beside the records, so anyone who receives it, person or agent, receives the vocabulary needed to read it.

Types are versioned, so the vocabulary can change as the work does, and it can be passed on so another team starts from yours. [The model in full](/model).


### Open that meeting yourself

The meeting example is a real SRS file. Open it in the browser to read it and change it, with no install and no account.

You will see the note, the decision and the two tasks, and the links between them. To read it without opening anything, here it is [as a document](/try/meeting.md) and [as data](/try/meeting.json). Engineers can run the same file from the command line or hand it to an agent, and can see [what it holds on disk](/model#repository).


### Open it in your browser

No install and no account: the sample opens in the browser editor, built on srs-web. The files stay on your device.

https://app.semanticops.com/?open=https://semanticops.com/try/meeting.srs


### For engineers: run the CLI

Install the srs engine with one line, unpack the sample, then check it and look around.

curl -fsSL https://engine.semanticops.com/install.sh | sh
srs archive unpack meeting.srs --target meeting
srs repo validate --repo meeting
srs repo map --repo meeting


### For engineers: point your agent at it

Give your agent /llms.txt to read, or start the MCP server so its writes go through the tools. A first question to ask it: every task that depends on the standup decision.

srs mcp serve --repo meeting


### How one repository grew

μ.democracy is research into the craft that lets people act together to bring about change. Its repository started as a single statement of purpose and grew, layer by layer, into a [published story](https://mudemocracy.org/small-democracy) with open data behind it.

When the understanding changed, the old names were kept and anything worked out from them was marked for checking. Nothing was lost on the way, and the repository is still growing. [Follow the research case](/patterns#research-case).

This site is another. Every page here is drawn from the records of one SRS repository, and the same records are published for agents: read [this page as data](/agents/home.md), or see [how the two surfaces are made](/ai#agents-as-data).


### Read it, run it, argue with it

The standard is open and in a formation phase, so the useful contributions are early ones.

You do not need to be an engineer. Open the sample, try it on something of your own, and [tell us](/about#about-contact) what types you defined: the vocabularies people build are the best evidence of what the standard needs.

The specification, the reference engine, the browser editor and the VS Code extension are public on GitHub. Open an issue where the standard is unclear or wrong.

- [srs](https://github.com/the-greenman/srs): the specification
- [srs-rust](https://github.com/the-greenman/srs-rust): the reference engine and CLI
- [srs-web](https://github.com/the-greenman/srs-web): the browser editor
- [srs-vscode](https://github.com/the-greenman/srs-vscode): the VS Code extension


