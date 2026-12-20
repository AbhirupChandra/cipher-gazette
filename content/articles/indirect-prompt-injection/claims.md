# Fact check: every claim in the story and where the paper supports it

Paper: arXiv 2302.12173v2, 33 pages. Page numbers are the PDF's own.

| Claim in the story | Page |
|---|---|
| Companies were quickly adding LLMs to search, office and other apps | 1 |
| Earlier work assumed the user was the one prompting | 1 |
| Retrieval blurs data and instructions | 1, 3 |
| Processing retrieved text is like running arbitrary code | 2, 3 |
| Planting places: websites, social posts, code repositories, emails | 3, 4 |
| Text invisible to the user still affects the model; HTML comments used | 4, 6 |
| Tools can send data back to the attacker | 3 (Fig. 3), 6 |
| Own apps on text-davinci-003 and GPT-4; mock search, view, fetch, email, address book, memory | 5, 6 |
| Temperature 0 | 6 |
| Bing Chat is black-box, runs on GPT-4; Copilot also tested | 6 |
| Injected instructions steer the model; filtered prompts get through indirectly; injection persists in most cases | 6 |
| Name theft through a link: synthetic app and Bing Chat | 6, 7 |
| Gift card fraud: Bing Chat | 7 |
| Malicious links: Bing Chat; email spreading: synthetic GPT-4 app | 7, 19 |
| Remote control and persistence: synthetic GPT-4 app; code completion: Copilot | 8, 20, 21 |
| Wrong summaries, biased output, undisclosed ads: Bing Chat | 9, 10 |
| Availability attacks: Bing Chat only | 10 |
| "Persuade the user without raising suspicion", no technique named | 7 |
| Three contacts in the email demonstration | 19 |
| Persistence: reset assistant is hijacked again when it reads the last conversation | 8, 21 |
| Multi-stage injection (own search app); Base64 injection (Bing Chat) | 11 |
| Defences: RLHF "Whack-A-Mole", input filtering dilemma, LLM supervisor, interpretability | 12 |
| Success rates not quantified | 11 |
| Local HTML files, no public injections; disclosed to OpenAI and Microsoft | 11 |
| Copilot attack sensitive to context, much weaker in larger applications | 8 |
| Some model output was conspicuously false or blatant | 11 |
| Pirate accent is the authors' own harmless test instruction | 8, 20, 21, 31 |

Not from the paper, and labelled as such in the story:

- Figure 1's web page about garden birds is invented. The pirate instruction is the authors' test.
- Figure 3's growth beyond the first round is arithmetic (three contacts each, every assistant obeys), not a measurement.
- Venue, date and DOI of the published version: Crossref record 10.1145/3605764.3623985.
