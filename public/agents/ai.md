<!-- generated from source/ by scripts/source/build-source.mjs; do not edit -->
# SemanticOps: ai

### Working with AI

Information in an age of AI: SRS holds depth, not proof. Then how agents work with the records: a small model on a small job, writes checked by the tools, an editor where agents annotate and you write, and this site read as data.


### Information in an age of AI

AI is now part of almost everything we write, and the text alone can no longer tell us where it came from. SRS holds depth, not proof.

We used to assume a person wrote what we read. That assumption is gone. Anyone can paste a passage and call it their own, and any check that claims to prove who wrote something can be gamed. SRS does not try. A record says who made it, a person or a named agent, but that is a declaration, not a guarantee.

What SRS holds instead is depth: layers of context beneath each statement. Claims can link to the evidence they rest on, the evidence can say how far it has been checked, and the definitions travel with the data, so an agent reading a record knows what each field means and how to write it. With that depth a person can follow a statement back to where it came from, and an agent can work inside the meanings a group has agreed.

Working at the pace and scale AI makes possible means accepting that AI will miss the point, that data will be incomplete, and that some of it will be wrong or invented. One answer is to keep adding meaning over time, as sources are checked, links are made, corrections are kept and conversations are held. SRS is a file format, not a method, but it is built to hold that kind of accumulation. Errors can be found when they sit among enough context to contradict them. How a group builds that context, and what it decides it means, is up to the group.


### Not every job needs the biggest model

SRS writes the structure down, in the data. So a small model can take a small job and have its work checked, and the large model is kept for the work that needs judgement.

Hand an agent a page of markdown and it has to work out the structure for itself: which line is a decision, and which task depends on it. A large model usually manages. A small one often guesses.

In SRS the structure is written down. A record has a type. The type says which fields it needs, and each field says what goes in it. A relation has a type too. So you can give a small model one type and one job, like tagging meeting notes or sorting tasks. When it writes through the tools, the write is checked before it is saved. If it gets the shape wrong, it is told.

The work that needs judgement goes to a larger model, or to a person. They all work on the same files. And because the meaning is in the records, you can swap one model for another, or run one on your own machine. The records stay the same.


### Tools over mimicry

**title**: Tools over mimicry

**slug**: tools-over-mimicry

**summary**: Tool-enforced contracts beat look-alike files.

**body**: Agents imitate structure. Asked to add a record, an agent will readily write a JSON file that looks right, satisfies the format and skips validation and referential integrity. That is mimicry.

The defence is to make the tool the only door. A write goes through [a tool](/architecture#agents-and-mcp) that enforces the repository's Type and relation contracts, and a rejected write returns diagnostics and writes nothing. For example, a write tool refuses a relation whose type the package does not define, and says why.

**example**: {
  "content": [
    {
      "type": "text",
      "text": "relation validation failed for relation a145746d-dde0-4e91-9070-64a8bf3d1143: relation-type-unknown: E1: relation type 'owns' is not installed in the package"
    }
  ],
  "structuredContent": {
    "code": "relation-validation",
    "message": "relation validation failed for relation a145746d-dde0-4e91-9070-64a8bf3d1143: relation-type-unknown: E1: relation type 'owns' is not installed in the package",
    "details": {
      "relationId": "a145746d-dde0-4e91-9070-64a8bf3d1143",
      "message": "relation-type-unknown: E1: relation type 'owns' is not installed in the package"
    }
  },
  "isError": true
}

**spec_link**: https://github.com/the-greenman/srs-rust

**Depends on**: Agents and MCP


### The essay editor: you write, agents annotate

The [SemanticOps essay editor](https://essay.semanticops.com) is a way of writing with agents while keeping their work separate from yours.

You write the paragraphs. An agent works around them: it titles untitled paragraphs, links sources and problems, raises counter-claims, and answers your comments in a thread beside the paragraph. It does not rewrite the text.

The separation is held in the records. Each paragraph is a record. Each comment is its own record, linked to one paragraph, with a kind such as evidence, suggestion or objection. What you wrote and what an agent added stay apart, so you can read either on its own, decide what to take, and remove the rest without touching your words.

SRS does not enforce this. It is a choice the editor makes, and one a group can make for its own work. [The pattern in general form](/patterns#agent-annotates).


### Agents read this site as data

This site has two surfaces built from one source. People get the pages. Agents get the records.

Every page is projected from an SRS repository, so an agent never needs to scrape HTML. [/llms.txt](/llms.txt) is the entry point. `/agents/<page>.md` and `/agents/<page>.json` carry each page as markdown and as JSON. [/agents/semanticops.srs](/agents/semanticops.srs) is the whole repository as one portable archive that an SRS client or MCP server can open and query.

The same facts reach two readers. Each surface can be designed for its reader because the meaning lives in the records and not in either surface.


