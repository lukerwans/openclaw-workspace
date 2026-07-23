## Description: <br>
Captures learnings, errors, and corrections to enable continuous improvement for OpenClaw agents. <br>

This skill is ready for commercial/non-commercial use. <br>

## Publisher: <br>
[pskoett](https://clawhub.ai/user/pskoett) <br>

### License/Terms of Use: <br>
MIT-0 <br>


## Use Case: <br>
External developers and OpenClaw users use this skill to keep local markdown records of corrections, command errors, feature requests, and reusable learnings. The optional OpenClaw hook can remind agents to review those records and can append redacted error summaries after a session ends. <br>

### Deployment Geography for Use: <br>
Global <br>

## Known Risks and Mitigations: <br>
Risk: Local learning logs and optional session-end error summaries may contain sensitive paths, error text, or imperfectly redacted transcript excerpts. <br>
Mitigation: Keep .learnings out of version control, review entries periodically, and disable the hook or remove the .learnings directory if persistent session-end sweeps are not wanted. <br>


## Reference(s): <br>
- [ClawHub skill page](https://clawhub.ai/pskoett/skills/self-improving-agent) <br>
- [OpenClaw integration guide](references/openclaw-integration.md) <br>
- [Examples](references/examples.md) <br>
- [Uninstall guide](references/uninstall.md) <br>


## Skill Output: <br>
**Output Type(s):** [text, markdown, shell commands, configuration, guidance] <br>
**Output Format:** [Markdown guidance with inline shell commands and file templates] <br>
**Output Parameters:** [1D] <br>
**Other Properties Related to Output:** [Creates or appends local .learnings/*.md files when the agent follows the skill; the optional OpenClaw hook can append redacted error summaries.] <br>

## Skill Version(s): <br>
4.0.1 (source: ClawHub server release evidence) <br>

## Ethical Considerations: <br>
Users should evaluate whether this skill is appropriate for their environment, review any generated or modified files before relying on them, and apply their organization's safety, security, and compliance requirements before deployment. <br>
