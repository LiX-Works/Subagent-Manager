# Optional external specialists

Start with the tools already available to the lead and native workers. Use an external provider only when the user explicitly requests it. A question about a model, a link to a post or a video attachment alone does not select a provider.

## Before sharing material

1. Match the request to the actual input. A transcript can answer a wording question. A brief visual event needs frames, and an audio claim needs a recording or reliable transcript. For a public discussion, start with the original post and the replies relevant to the question.
2. Identify the smallest input that the user permits this provider to receive. Remove private paths, unrelated material, secrets, tracking parameters and access-bearing links. A request to consult a provider does not authorize sharing unrelated files or an entire conversation. Keep restricted material local.
3. Check the selected client's current tools, supported model and effort, workspace and limits. External clients have separate sessions and integrations. Do not assume they inherit the lead's tools, permissions or access. Use an isolated task directory when the client could otherwise read or modify unrelated data. A planning prompt alone cannot enforce isolation.
4. Use only authorized included access. Do not change accounts, subscriptions, billing, credentials or system settings. Skip idle health checks and automatic quota tracking. Set a time boundary appropriate to the task and check for partial effects before retrying.

## Request evidence the lead can check

- [Gemini via AGY](google.md) can help interpret media when requested. Preserve source IDs, clip offsets and the time base. Inspect neighboring frames for brief transitions. Report gaps, overlap, estimated timestamps and any missing audio. Distinguish a requested sampling rate from one confirmed by the actual input or tool.
- [Grok](grok.md) can help trace public discussions when requested. Return original links, authors, dates, exact claims, relevant replies and important contrary evidence. Check which posts the client actually retrieved.

The lead verifies important observations against the original material. A successful process exit alone says nothing about coverage. If a requested client fails, preserve verified work, state the specific gap and use authorized alternatives for independent portions. Never attribute a replacement result to a provider that did not produce it. Keep prompts, raw responses and account data out of the public project.
