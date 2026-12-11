<!-- generated from source/ by scripts/source/build-source.mjs; do not edit -->
# SemanticOps: architecture

### Architecture

How SRS is layered: a standard independent of any implementation, one core consumed identically by every client, and the forms a repository travels in.


### Layers that each stand alone

Meaning, expression and operation are separate planes, and each layer works without the layers above it.

SRS is built so that the standard, the engine and the clients can each be replaced without rewriting the others. How agents work with it is on [Working with AI](/ai).


### Three planes

Meaning, expression and operation.

**Meaning** is what things are: the substrate, then definitions, then instances. **Expression** is how meaning becomes something to read: selection, then composition, then presentation, then projection. **Operation** is how people and agents act on it: the core service, then adapters, then clients.

Each layer works without the layers above it. Meaning is complete without any expression, and expression is complete without any client. Meaning and expression are held apart on purpose: the same meaning can take many expressions, and no expression changes the meaning. That separation is what lets one source serve two readers.


### Capability layering

Implemented once, consumed identically.

A capability is implemented once, in the core, and consumed identically by every client. Clients add presentation, never semantics. There is no server to run and no database to host. The core works directly on the files. From the inside out: the core holds types and validation and does no I/O. One repository service wraps it. Adapters expose that service: a CLI with a stable JSON envelope, WebAssembly bindings and an MCP server. Clients such as a browser editor and a VS Code extension sit on the adapters.

The test: if two clients could ever disagree about the answer, the logic is in the wrong place.

Every adapter answers in the same envelope. A command that ran exits with code 0 either way, so check `ok`, not the exit code. A failure names each problem with a stable `code`, and a WebAssembly error or an MCP tool error carries the same code.

**Example (JSON)**: {
  "ok": true,
  "command": "repo validate",
  "version": "0.1.0",
  "payload": {
    "diagnostics": [],
    "summary": {
      "checked": 5,
      "errors": 0,
      "warnings": 0,
      "advisories": 0
    }
  }
}

{
  "ok": false,
  "command": "repo validate",
  "version": "0.1.0",
  "payload": {
    "diagnostics": [
      {
        "severity": "error",
        "path": "records/tier-2/decision-6e37d4fb.json",
        "message": "missing required field key: title"
      }
    ],
    "summary": {
      "checked": 5,
      "errors": 1,
      "warnings": 0,
      "advisories": 0
    }
  },
  "diagnostics": [
    "[records/tier-2/decision-6e37d4fb.json] missing required field key: title"
  ],
  "errors": [
    {
      "code": "unclassified",
      "message": "[records/tier-2/decision-6e37d4fb.json] missing required field key: title"
    }
  ]
}

**Definition**: https://github.com/the-greenman/srs-rust

**Depends on**: Spec independence


### Compared with

What you get over the usual alternatives, and what you keep.

- **Instead of Markdown with frontmatter:** you get typed fields and relations an agent can query, and you keep plain files, readable in any editor.
- **Instead of a database (SQLite, Postgres, Notion):** you get the same queryable structure, and you keep no server, no vendor and files in git.
- **Instead of JSON-LD or RDF:** you get a small model and readable documents, and you keep your own types, not a global ontology.


### Spec independence

The standard stays valid with no implementation present.

The specification is data and schemas, not code. It remains valid without any Rust or JavaScript present, and the reference engine consumes it as an external repository instead of embedding it.

If every implementation disappeared, the standard would still say what a conforming repository is, and anyone could write another engine against it.

**Definition**: https://github.com/the-greenman/srs


### Self-hosting

The specification is itself an SRS repository.

The content of the specification lives as Records with their own Types. The rendered specification is a Projection of those records: derived, never authoritative. The standard is held to its own rules, because a standard that cannot describe itself is not ready to describe anything else.

This site follows the same pattern. Its facts are records in a repository, and every page is a projection of them.

**Definition**: https://github.com/the-greenman/srs


### Agents and MCP

The same tools for a person's client and for an agent.

`srs mcp serve` runs an MCP server over a repository. Its tools include `find`, `similar`, `neighbours`, `read`, `record_create`, `record_update`, `record_transition`, `relation_create`, `note_create`, `note_graduate`, container edits, attachments, protocol runs and `repo_validate`. Its resources include a repository map, the navigation and an agent index: a one-page orientation that tells a cold agent what is here.

The same tools run in the browser over WebAssembly, so an agent in the editor and an agent on the command line meet one contract. When several agents share one open document, each can see where the others are looking and what has changed since the last save. `find` and `similar` are lexical: they match words, not embeddings.

**Example (JSON)**: {
  "name": "find",
  "arguments": {
    "typeName": "concept",
    "contentMatch": "relation",
    "limit": 5
  }
}

**Definition**: https://github.com/the-greenman/srs-rust

**Depends on**: Capability layering


### Travelling forms

One repository, three portable forms.

A repository on disk is a folder, and it can travel in three forms. `.srs` is the default interchange: a deterministic zip of the folder, byte-identical when packed again. `.srsj` is a single JSON file. `.srspkg` carries a Package: definitions only, never records.

Portability over possession: a capability that exists only in place is captivity. If a repository can only be used inside the tool that made it, the tool owns the knowledge. This site publishes its own source as [/agents/semanticops.srs](/agents/semanticops.srs).

**Definition**: https://github.com/the-greenman/srs


