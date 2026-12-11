<!-- generated from source/ by scripts/source/build-source.mjs; do not edit -->
# SemanticOps: home

### Home

SRS is an open file format for knowledge that keeps changing: structured enough to analyse, open enough to grow, and readable by people and AI alike. This site is generated from the records of an SRS repository.


### Structured enough to analyse. Open enough to grow.

SRS is an open file format for knowledge that keeps changing. People read it as a document, agents work with it as data, and the picture can grow without losing where any of it came from. It is just a file you can take anywhere: no database, no infrastructure required.

A PDF holds a document's presentation intact as it travels. SRS holds its meaning intact. Share the file and you share more than the surface: the memory and the raw material behind it come too, so the next team, the next round or another organisation can build on what was learned. And unlike a PDF, it can keep growing.

It is made for research and learning teams, programmes that learn across many cases, groups that govern themselves, and the engineers who build for them.


### Knowledge does not travel intact

The hard part is to transfer a complex unit of knowledge, intact, from one mind or system to another, or from one moment to the next. Not a file, not a message, not a row in a database.

Prose leaves structure and relationships to be inferred, by people and agents alike. A database row can be queried, but the meaning around it stays behind. The context of a collaboration is usually lost the moment it leaves the room: the decision survives, while the reasons, the objections and the dependencies do not.

So we keep two copies: a document people can read and a database software can query. They drift apart, and the database usually lives on someone else's infrastructure. SRS keeps one copy, in a file you hold, that serves both.

Knowledge also has to travel through time. Research adds to itself, names change, and categories are split or merged as understanding shifts. If each change overwrites the last, nobody can say what an earlier conclusion rested on. SRS keeps identities stable while the words around them change, so new understanding is built on the old instead of replacing it.


### From conversation to record

Meaning starts informal: in a meeting, a call or a voice note, long before anyone knows what it will become. SRS can hold as much of that as a group wants to keep.

Words can be kept as spoken, dated, with who said them and how. Structure can come later and in layers. A note can graduate into records, and the note stays, linked to what was made from it. A passage can be linked to the decision it shaped, and a remark from weeks ago can be linked as evidence for a choice made today.

The formal record does not have to replace the conversation it came from; it can point back to it. The reasons can survive with the decision, and anyone can go back to how it sounded when it was first said.

We are trying to keep the data warm, in the sense Nora Bateson gives [Warm Data](https://batesoninstitute.org/warm-data-labs): information about the relationships that hold a system together, kept in the contexts that give it meaning. Moving from informal to formal is where that warmth is usually lost. The format is built so that it does not have to be: the informal and the formal sit side by side, joined by links. How a group moves between them is up to the group.


### How one repository grew

μ.democracy is research into the craft that lets people act together to bring about change. Its repository started as a single statement of purpose and grew, layer by layer, into a published story with open data behind it.

First came the words: dated notes of what was said, by voice or in chat, with an AI's answers labelled as unchecked until the sources were found. Then conversations, sources with a warrant for how far each was checked, and quotations that say which words and where. Claims and arguments were built on those, essays were written from them, and comments tested each paragraph against the evidence.

Then the numbers: datasets in which every figure keeps its source, with a recorded rule for when sources disagree. From all of it came the [small democracy story](https://mudemocracy.org/small-democracy), whose charts and chapters are drawn from the same records.

Then the understanding changed. Markers became six capacities. The old names were kept, the data was graded again, and anything worked out from the old shape was marked for checking. Nothing was lost on the way. [Follow the research case](/patterns#research-case).


### Information in an age of AI

AI is now part of almost everything we write, and the text alone can no longer tell us where it came from. SRS holds depth, not proof.

We used to assume a person wrote what we read. That assumption is gone. Anyone can paste a passage and call it their own, and any check that claims to prove who wrote something can be gamed. SRS does not try. A record says who made it, a person or a named agent, but that is a declaration, not a guarantee.

What SRS holds instead is depth: layers of context beneath each statement. Claims can link to the evidence they rest on, the evidence can say how far it has been checked, and the definitions travel with the data, so an agent reading a record knows what each field means and how to write it. Depth is what lets a person follow a statement back to where it came from, and what lets an agent work inside the meanings a group has agreed.

Working at the pace and scale AI makes possible means accepting that AI will miss the point, that data will be incomplete, and that some of it will be wrong or invented. One answer is to keep adding meaning over time: each source checked, each link made, each correction kept, each conversation held. SRS is a file format, not a method, but it is built to hold that kind of accumulation. Errors can be found when they sit among enough context to contradict them.

Because the structure is written down, the work can be shared out. A small model can take one narrow job and have its writes checked against the types. Work that needs judgement goes to a larger model or a person, and they all work on the same files. One agent can also work across several repositories at once, so separate cases can be searched together while each stays in its own file.

Accumulated context is what makes wide exploration and synthesis possible, bringing far more material together than anyone could hold alone, while still supporting careful analysis of any single part. How a group builds that context, and what it decides it means, is up to the group.


### Who holds the record

Groups that govern themselves need a record that nobody else holds.

Co-ops, collectives, communities and research teams make decisions together, and more and more alongside agents that draft, summarise and act. If the record lives inside a platform, the platform holds the memory and sets the vocabulary, and can take both away. SRS keeps the record in a file the group owns, in types the group defined, readable by every participant, human or not. It can sit alongside the systems a group already uses; it does not ask them to move.

Holding the file is not the same as holding the meaning. Where sovereignty sits when agents do most of the writing is a question we are still working on. [See the open question](/patterns#where-sovereignty-lies).

SRS was first built to support [μ.democracy](https://mudemocracy.org), and it stands on its own. [About the project](/about).


### Define what you need. The definitions travel with the data.

SRS does not ship a fixed schema. You define the types your work needs, when it needs them, and those definitions travel in the file beside the records that use them. Anyone who receives it, person or agent, receives the vocabulary needed to read it.

1. **Capture.** Start with notes, as said or written.
2. **Shape.** When a pattern emerges, define a type for it: a finding has a statement and its evidence; a decision has its reasons.
3. **Graduate.** Turn notes into records. The notes stay, linked to what was made from them.
4. **Link.** Connect sources, claims and decisions with named relations, such as `evidences`, `derived-from` and `supersedes`.
5. **Read two ways.** Documents for people, data for agents, from the same records.
6. **Share.** Pass your vocabulary on as a package, so another team can start from yours.

Types are versioned, so the vocabulary can change as the work does without breaking what was written under the old one.


### Records are the source. Documents are projections.

Records are the source of truth: the authoritative stored representation. Rendered documents are projections of those records: derived, never authoritative.

Instead of writing a document and hoping its structure can be recovered later, SRS captures knowledge as small, typed, addressable records with explicit relations between them. You decide how records become a document, and the document can be regenerated at any time. Edits go into the records, never into the output.

This site works that way. Every page, and every file in the agent section below, is generated from records in an SRS repository.


### Six constructs, each small

Six small constructs. You use the first two to define your own vocabulary, and the rest to fill and organise it.

- **Field**: the smallest unit of meaning, with a stable identity and guidance for AI.
- **Type**: a versioned composition of Fields that says which questions a record must answer. You define it and it is stored in the repository.
- **Record**: knowledge bound to a Type. A **Note** is its free-text precursor.
- **Relation**: a typed, binary edge between two records, read as source, type, target.
- **Container**: a declared, ordered selection of records. A boundary means what it holds.
- **Package**: the Fields and Types a repository uses, distributed together.

The [model page](/model) takes each in turn, with real examples.


### A standard, an engine and two editors

Four projects share one standard, and each does one job.

The [projects page](/projects) says where each fits.


### srs

**Kind**: Open standard

The specification, authored as its own data.

An open, implementation-independent standard for portable semantic documents. The specification is itself an SRS repository: its content (its prose, invariants, extensions and decisions) is authored as records, and the rendered specification is a projection of them. JSON Schemas and conformance fixtures are published alongside as files.

**Audience**: Implementers, tool builders and anyone who needs to know exactly what a conforming repository is.

**Makes possible**: A second implementation, in any language, that reads and writes the same repositories as the first.

**Repository**: https://github.com/the-greenman/srs

**Licence**: Apache-2.0


### srs-rust

**Kind**: Reference engine

One core behind a CLI, WebAssembly bindings and an MCP server.

A library-first reference implementation. The core holds types and validation. One repository service sits over it and is exposed as a command line with a stable JSON contract, as WASM bindings and as an MCP server.

**Audience**: Engineers who script, validate or embed SRS, and agents that need a tool-enforced way to write records.

**Makes possible**: Every client gets the same answer, because the logic exists once.

**Repository**: https://github.com/the-greenman/srs-rust

**Licence**: MIT or Apache-2.0

**Depends on**: srs


### srs-web

**Kind**: Browser editor

Edit SRS repositories entirely client-side, on storage you own.

An opinionated browser editor, thin over the WASM core. It works against local files, Dropbox, Google Drive and GitHub, and opens a repository in the editor that suits it: a repository explorer, governance records, guides or essays written as structured paragraphs. Its agents panel connects MCP agents to the document you have open.

**Audience**: People who work with structured knowledge and want it to stay theirs.

**Makes possible**: Reading and editing a repository with nothing to install, while the files stay in your own storage.

**Repository**: https://github.com/the-greenman/srs-web

**Licence**: Apache-2.0

**Depends on**: srs-rust


### srs-vscode

**Kind**: VS Code extension

Repositories in your workspace, with views for navigating them.

A thin VS Code extension over the srs binary. Tree and navigator views, validation on save, preview and a relation graph, for engineers who keep repositories in their workspace.

**Audience**: Engineers who keep SRS repositories next to their code.

**Makes possible**: Working on records the way you work on source: in the editor, in git, with validation as you save.

**Repository**: https://github.com/the-greenman/srs-vscode

**Licence**: Apache-2.0

**Depends on**: srs-rust


### Commitments that decide the rest

When two designs both work, these choose between them.

One governing idea, and the principles that follow from it. All of them are on the [principles page](/principles).


### The governing core

SRS preserves semantic sovereignty through portable data.

Meaning stays under the control of the people who made it, and moves between tools, implementations and time without captivity or silent loss. Portability alone is not enough: data that travels without a stable identity, its relations or interpretable semantics has lost the meaning it carried.

The principles below follow from it. The openness of the spec is the mechanism for all of them: an open, implementable standard is what makes the data portable and the decisions the group's own.


### Depth without overload

Give the receiver enough context to understand, and never more than they can take in.

Depth of context and freedom from overload pull against each other, and SRS keeps both. Knowledge is layered and drillable: a meaningful surface that can be entered progressively, deeper on demand. In the model, a Container's outline is the surface and the records nested beneath an entry are the depth. Going deeper adds detail. It does not change the story.


### One source, two readers

The same records serve people and agents, each through a surface built for them.

Facts live once, as records, and a Composition projects them for each reader. People read a projection designed for people. Agents read the records as data, through tools or as files, with no scraping. Neither surface is a degraded copy of the other, because neither is the source.


### Agents read this site as data

This site has two surfaces built from one source. People get the pages. Agents get the records.

Every page is projected from an SRS repository, so an agent never needs to scrape HTML. [/llms.txt](/llms.txt) is the entry point. `/agents/<page>.md` and `/agents/<page>.json` carry each page as markdown and as JSON. [/agents/semanticops.srs](/agents/semanticops.srs) is the whole repository as one portable archive that an SRS client or MCP server can open and query.

The same facts reach two readers. Each surface can be designed for its reader because the meaning lives in the records and not in either surface.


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


