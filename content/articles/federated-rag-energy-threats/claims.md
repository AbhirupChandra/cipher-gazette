# Fact check: every claim in the story and where the paper supports it

Paper: IEEE Network 40(1), January/February 2026, pages 13 to 19 (DOI 10.1109/MNET.2025.3619162). Page numbers are the journal's.

| Claim in the story | Page |
|---|---|
| Internet of Energy joins energy resources, grid equipment and consumer devices; each device is a possible entry point | 13 |
| Edge devices continuously produce logs | 16 |
| General chatbots lack specialist knowledge; retraining is costly; pooling logs raises privacy concerns | 13, 15 |
| First author and both corresponding authors are at the University of Exeter | 13 |
| RAG looks up outside information at answer time; federated learning shares model updates, not raw data | 14, 15 |
| Federated RAG does not change the model's parameters | 16 |
| Each client embeds its labelled logs, indexes them and adds new ones as they arrive | 16 |
| The central model splits a line into fixed template and variable parts, then queries every client | 16, 17 |
| Reciprocal rank fusion: 1 ÷ (constant + rank), summed over clients; used because scores may be noisy or inconsistent | 16 |
| BGL logs, Blue Gene/L, Lawrence Livermore; 4,747,963 lines, 348,460 (7.34%) anomalous, labelled by hand | 16 |
| 10,000 sampled; 8,000 training, 2,000 test | 16 |
| 30 simulated clients, random uneven split; top 5 matches from each | 17 |
| GPT-3.5 Turbo and GPT-4o | 16, 17 |
| Precision and recall for all six detectors (rounded to whole percentages) | 17 (Table 1) |
| DeepLog and GPT-3.5 without FeRAG flagged scheduler restarts and maintenance logs | 17 |
| GPT-4o with FeRAG missed subtle anomalies such as repeated login attempts | 17 |
| k of 1, 3, 5, 10: large gains to 3, then 5, marginal at 10 | 17, 18 |
| CyBERT and SecurityBERT left out as incompatible with the setup | 17 |
| The prompt gives the model similar logs with their classifications | 17 (Fig. 3) |
| Open problems: varied log formats, non-text data, network traffic | 18 |

Not from the paper, and labelled as ours in the story:

- About 1,220 alarms falling to 190, 147 real problems and five missed. Worked out from Table 1: 2,000 × 7.34% = 147; alarms = recall × 147 ÷ precision.
- Up to 150 snippets per question: 30 sites × 5 matches.
- The privacy section's point that new lines go out to every site and matches travel back follows from pages 16 and 17. The paper makes no measurement of what this reveals.
- Repeated logins as a possible sign of password guessing is general security knowledge.
- The limits about supercomputer data, no single-archive comparison and no timings are our reading of what the paper does and does not report.

Left out on purpose:

- DeepLog's F1 score. Table 1 prints 0.268, but its precision and recall give 0.282. The other five rows agree.
- F1 values at k = 5. Figure 4 appears to show about 0.87 and 0.55, while Table 1 gives 0.849 and 0.496.
- The paper's estimate of 512 to 1,024 bytes per embedding, which looks low for the embedding model named.
