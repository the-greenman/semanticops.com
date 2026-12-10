<!-- generated from source/ by scripts/source/build-source.mjs; do not edit -->
# SemanticOps: patterns

### Patterns

Five ordinary situations where meaning gets lost in prose, what SRS does about each, mechanism by mechanism, and real repositories that show it.


### Where records beat prose

Each pattern is an ordinary situation, what goes wrong in it, and the mechanism SRS uses.

The first five cases are small and invented. Each is a situation that any team keeping knowledge in text will recognise. The cases after them are real, and each one links to something you can open. Where a rule is a repository's own governance and not something the tools enforce, the pattern says so.


### A markdown knowledge base decays

A team keeps its knowledge as markdown notes that people and agents both edit. It is kept in order with real discipline: an index note, aliases, a rename protocol, written load instructions for agents and a validator script.

**What goes wrong**: Every one of those rules is prose or convention. Nothing refuses a bad state, so bad states get in.

- A rename leaves links pointing at nothing, including inside the navigation notes themselves.
- A share of notes become orphans that nothing links to.
- Frontmatter keys and `status` words drift between hand-written notes.
- The index note falls behind the folder.
- Nobody can say which note is current.

**What SRS does**:
- **Immutable ids and a title field.** A rename touches one field. Every edge still targets the id.
- **Typed fields.** A record with a missing or wrong key is rejected.
- **Typed relations.** An edge is validated: its target must exist and its type must be installed.
- **Supersession.** "Current" is a query over `supersedes` relations, not a guess.
- **A generated agent index** replaces hand-kept load instructions.

**Case**: Rename "Decision architecture" to "Decision practice". In markdown, nine links keep the old name. In SRS, one field changes and `srs repo validate` stays clean. Delete a target and validation fails, instead of the page rendering an empty link.


### Claims that cite their sources

A team wants its knowledge to be usable: each claim should say where it came from, and a disagreement should be visible instead of buried. They also want AI to help write it without inventing things.

**What goes wrong**:
- A claim in prose has no address, so a source cannot be checked against the sentence it supports.
- A counter-claim sits in another document, or in someone's memory.
- Systems that build chunking, embeddings and retrieval into the knowledge schema weld meaning to infrastructure: change the retrieval and the knowledge model moves with it.

**What SRS does**:
- **A claim is a record.** It is linked to its evidence with `evidences`.
- **Evidence is a record** that names a source and a quotation from it.
- **A counter-claim** is another claim with its own source, linked to the first.
- **Guidance steers AI writing.** Each Field carries `aiGuidance` that says how it is to be written.
- **Retrieval stays outside.** SRS keeps the semantics in the core and leaves retrieval to a companion layer. `find` is lexical.

**Case**: The claim "Remote standups reduce meeting load" is evidenced by quotation Q1 of source S1, a survey. A counter-claim, "Standups shift load to chat", has its own source S2. A guide page renders the claim, its evidence and the counter-claim together.


### An agent annotates and never edits

A person writes the text. An agent helps by adding structure around it: titles for untitled paragraphs, links to sources and problems, counter-claims.

**What goes wrong**:
- When the agent edits the text itself, the author's words change under them.
- There is no clean way to take the agent's work back out.
- Edits and annotations end up mixed in one file.

**What SRS does**:
- **Structure lives in separate records.** Titles, links and counter-claims are records and relations beside the text.
- **Removal is clean.** Delete the agent's records and the text is byte-identical.
- **Each annotation is its own record**, so what the agent added can be told apart from what the person wrote.
- **Enforcement is honest.** SRS gives the mechanism: records, relations, and a session write guard that a client can apply. The rule that agents never edit the text is the repository's own governance, not a tool rule.

**Case**: A paragraph has no title. The agent adds a title record, a link to a source and a counter-claim, each as its own record. The paragraph itself is never touched. Remove the three records and the text is exactly what the author wrote.


### A standard kept as records

A specification is kept as records: sections, invariants, concepts and decisions, each decision with its accepted costs and review triggers. The published document is generated from them.

**What goes wrong**:
- A specification kept as one document drifts from its own parts.
- A hand edit to the output is not reflected in the source, and nobody notices.
- A decision loses its reasons, so nobody knows when to reconsider it.

**What SRS does**:
- **Sections, invariants, concepts and decisions are records**, linked by relations such as `refines`.
- **The document is a projection.** A Composition renders it, and it can be regenerated at any time.
- **A drift check** re-renders the document and fails if anyone hand-edited the output.
- **A decision names its cost and its review trigger**, so reconsidering it is a recorded act.

**Case**: Decision D2 "Use opaque ids" `refines` D1 "Records need stable identity". Its accepted cost is "ids are unreadable" and its review trigger is "if tooling cannot resolve ids". A hand edit to the rendered page turns the drift check red. The SRS specification itself is maintained this way.


### Feedback that stays with the paragraph

A person writes a long piece over weeks, changing its order and wording as the argument settles. Readers and an AI assistant leave feedback along the way: suggestions, objections, questions and evidence.

**What goes wrong**:
- A margin comment is pinned to a span of text. When the text is rewritten or moved, the comment drifts or is lost.
- A move breaks the hand-over between paragraphs, and nothing records which paragraph a line used to lead into.
- Text that is cut is gone, so an earlier shape of the argument is hard to get back.
- Feedback and the evidence it rests on live in different places.

**What SRS does**:
- **A paragraph is a record.** Its id stays the same when its words or its position change.
- **A comment is a record** linked to exactly one paragraph by `comments-on`, with a kind such as suggestion, objection, evidence, question or task. Rewriting or moving the paragraph keeps the comment attached.
- **Order is an arrangement in a container**, kept apart from the paragraphs, so reordering is one change and a comment can be about order.
- **Draft, bin and snapshots are containers** kept beside the piece, so taking text out or going back is a change to records, not a loss.
- **Evidence is related, not pasted.** A source record `evidences` a paragraph, so a comment can point at what is attached and how strong it is.
- **The words stay the author's.** Comments sit beside the paragraphs. That an agent comments and does not rewrite is the repository's own governance, as in the pattern where an agent annotates and never edits.

**Case**: An essay on a community garden has a paragraph P3, "Why volunteers leave". A reader adds comment C1 (evidence) that points at survey S1, and comment C2 (suggestion): "swap P3 and P4". The author swaps them, and C1 and C2 still point at P3. The last line of P2 led into P3 and now leads into nothing, so comment C3 on P2 says so. Before: margin notes slide off the text they were about. After: every comment keeps its paragraph.


### An essay, stored as records

[Rebuilding Small Democracy](https://mudemocracy.org/ideas/rebuilding-small-democracy) is an essay on the μ.democracy site. The page you read there is built from these records.

*Rebuilding Small Democracy* is the μ.democracy theory of change. It is written in the essay editor, and each paragraph is a record in the μ.democracy repository.

**Two containers.** The essay container holds the paragraphs in reading order, anchored by the essay record. A references container beside it holds the sources, quotations and claims the essay draws on. Each source carries a warrant level: verified, secondary, tertiary, recalled or not read.

**One paragraph, followed.** The paragraph titled "The building blocks" has several comments, each linked to it alone. An evidence comment checks a sentence about communities in crisis against the sources now attached. It supports a narrower version, that the crisis was exclusion, and names two limits: enforcement was uneven, and one strand of history is not the whole story. Two comments are about order: after a paragraph moved, a closing line handed over to a paragraph that was no longer next. Another says the ending does not yet answer the essay's opening question.

**Links beyond the essay.** A research report on delegation `evidences` the paragraph. An argument test, "Teaching one skill alone disillusions", is `derived-from` it, so the essay and the theory of change it states can be tested against each other.

**What changed.** The research found convergence rather than descent: groups kept rediscovering the same devices. The paragraph now says so in the author's words: "There is not a single, unbroken lineage, but a repeated convergence."


### Research that keeps its evidence

[μ.democracy](https://mudemocracy.org) is action research into how groups decide together. Its notes, sources, arguments and essays live in one SRS repository, and the shape of that repository has changed as the research learned what it needed.

**A thought, a check, a finding.** One trail follows the Dissenters. The owner's thinking is kept as a dated note in his own words. Beside it sits an AI response labelled as general knowledge with sources still to verify, and an outcome that lists the sources to find. Each source then becomes a record with a warrant level. A comment on one paragraph of the essay above tests it against the evidence now attached, names where it would overclaim, and flags a sentence with nothing behind it. The finding moved the argument from one tradition handed down to the same craft rediscovered.

**Numbers that keep their sources.** The [small democracy story](https://mudemocracy.org/small-democracy) counts the rooms where ordinary members governed something: friendly society branches, co-operative societies, chapels, union branches, and the community shops and pubs opening now. Each dataset is a source record with an attached file and a description that states its limits. The files are published under CC BY 4.0: [rooms.csv](https://mudemocracy.org/data/small-democracy/rooms.csv) and [markers.csv](https://mudemocracy.org/data/small-democracy/markers.csv). Every figure is a row with its source, locator, warrant and a flag for whether it is plotted. Where sources disagree, a recorded decision sets the rule: the figure with the higher warrant is plotted, the others stay as rows, and at equal warrant nothing is plotted. The markers file grades each organisation against the markers of small democracy as shown, implied, assumed or absent, with an independent check. The chart's words are records too, so the caveat that a room counted is not a room attended sits beside the chart it qualifies.

**Conversations as evidence.** Each conversation where the work is explained, such as a call with a funder or a meeting with a councillor, becomes a record. Its parts are moves, retellings and terms: who used a word first, and whether the other side took it up. It also holds gaps, where the conversation showed something the argument or the website does not hold. Each gap has a kind: a page is missing, something was said but is not held, an overstatement, or default thinking. A transcript that names third parties stays private, and records cite it by line number.

**A picture that grows.** The research began with decisions. Looking at how groups record them led to markers: signs of self-government that could be traced in historical sources. The markers became six capacities. At each step the earlier shape stayed in the record. A capacity keeps the names it had before, and every claim, source and chart that used an old name still points at the same thing. When the definitions changed, the evidence was graded again against the new ones, and anything worked out from the old shape was marked stale until it was checked. The understanding moved; the provenance did not.

**Evaluation in the same records.** The theory of change is built from records of distinct types: observations that state how sure they are, mechanisms, conditions, outcomes, indicators and measurement results. Impact is a contribution claim, never sole attribution. Argument tests and reviews challenge the argument from inside the same repository.

**What it does not do.** It does not do the research. Reading, listening and judging stay with people. Agents comment and annotate, and the author writes. People decide, AI assists.


### A memory agents keep for each other

Our agents write down what they learn about the code: decisions, working rules and traps. Each one points at the part of the system it is about. [Make one for your project](https://skill.semanticops.com/srs-memory/SKILL.md).


