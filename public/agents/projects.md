<!-- generated from source/ by scripts/source/build-source.mjs; do not edit -->
# SemanticOps: projects

### Projects

The four SemanticOps projects as kinds of technology: the standard, the reference engine, the browser editor and the VS Code extension.


### A standard, an engine and two editors

SemanticOps is four projects that share one standard.

The standard says what a repository is. The engine implements it once, and the two editors add presentation on top of that engine. All four are public.

The engine has its own site, [engine.semanticops.com](https://engine.semanticops.com): how to install srs, the CLI and the MCP server.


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


### A memory agents keep for each other

Our agents write down what they learn about the code: decisions, working rules and traps. Each one points at the part of the system it is about. [Make one for your project](https://skill.semanticops.com/srs-memory/SKILL.md).


### Give your coding agent a memory

**title**: Give your coding agent a memory

**slug**: try-memory

**line**: Install a skill that keeps your project's decisions, conventions and known traps in an SRS repository your agent reads and writes. The script writes only into .claude/skills/srs-memory/ in your project and prints the next steps.

**action_label**: Install the skill

**command**: curl -fsSLO https://skill.semanticops.com/srs-memory/install.sh
bash install.sh


### μ.democracy

μ.democracy is the first consumer of SRS.

It uses the standard for decision practice, which makes it the first test of whether the model holds up outside the specification. SRS is tested against what μ.democracy needs. Visit [mudemocracy.org](https://mudemocracy.org).


### Where it is going

The direction is towards more portability, and away from becoming a platform.

Planned: working offline and reintegrating changes afterwards, a richer semantic diff, and federation between repositories. The standard is in a formation phase, so these will move.


