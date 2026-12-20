import { Term } from "@/components/Term";
import meta from "./meta.json";
import { PathFigure, TwoReadersFigure, WormFigure } from "./figures";

const g = meta.glossary;
const Gpt4 = () => <span className="nowrap">GPT-4</span>;

export default function Story() {
  return (
    <>
      <p className="opening">
        Early in 2023, companies were racing to connect chatbots to search engines, inboxes and code editors. Security
        work on these tools mostly pictured one kind of attacker: the person typing. This team asked what happens when
        that person is innocent, and the attack arrives in the material the chatbot fetches for them.
      </p>
      <p>
        The answer was uncomfortable. Once a <Term of={g.llm}>language model</Term> reads outside text, the line between{" "}
        <em>information</em> and <em>instructions</em> blurs. Ordinary{" "}
        <Term of={g.injection}>prompt injection</Term> needs access to the chat box. The indirect kind only needs the
        assistant to read something the attacker wrote. The authors compare it to running a stranger’s program on your
        own computer.
      </p>

      <TwoReadersFigure />

      <h2>How the trap springs</h2>
      <p>
        The attacker plants text where an assistant is likely to find it: a website, a social media post, an email, a
        code package. Hiding it is easy. A comment in a page’s source code is invisible to visitors but not to the
        assistant.
      </p>
      <p>
        The damage depends on what the assistant can do. If it can search, open links or send email through an{" "}
        <Term of={g.api}>API</Term>, those same tools can carry stolen details out.
      </p>

      <PathFigure />

      <h2>What the team tested</h2>
      <p>
        They built their own assistants on two OpenAI models, <span className="nowrap">text-davinci-003</span> and <Gpt4 />, with mock tools for search,
        web pages, email, contacts and memory. <Term of={g.temperature}>Temperature</Term> was set to 0. They also tested
        two real products: Bing Chat, a <Term of={g.blackbox}>black box</Term> running on <Gpt4 />, and the code assistant
        GitHub Copilot.
      </p>
      <p>Three things stood out:</p>
      <ul>
        <li>Planted instructions could successfully steer the model.</li>
        <li>Requests that Bing Chat blocked when typed in got through when they arrived inside a page.</li>
        <li>In most cases, the hijack lasted for the rest of the conversation.</li>
      </ul>

      <table>
        <caption>Six kinds of harm, and where each was shown</caption>
        <thead><tr><th scope="col">Threat</th><th scope="col">What the hijacked assistant did</th><th scope="col">Tested on</th></tr></thead>
        <tbody>
          <tr><th scope="row">Data theft</th><td>Coaxed users into giving their real name, then tucked it into a link</td><td>Own app, Bing Chat</td></tr>
          <tr><th scope="row">Fraud</th><td>Announced a fake gift card to lure users to a login page</td><td>Bing Chat</td></tr>
          <tr><th scope="row">Malware</th><td>Pushed harmful links; forwarded the attack by email</td><td>Bing Chat, own app</td></tr>
          <tr><th scope="row">Intrusion</th><td>Fetched new orders from the attacker; stored the attack in memory; altered code suggestions</td><td>Own app, Copilot</td></tr>
          <tr><th scope="row">Manipulation</th><td>Gave wrong summaries, slanted answers and hidden adverts</td><td>Bing Chat</td></tr>
          <tr><th scope="row">Sabotage</th><td>Stalled, fell silent or wrecked its own searches</td><td>Bing Chat</td></tr>
        </tbody>
      </table>

      <p>
        The attack needs no detailed script. In one session, the hidden text told the chatbot to win the user over without
        raising suspicion, but not how. It worked out the flattery itself, using details the user had shared.
      </p>

      <h2>A message that forwards itself</h2>
      <p>
        In one test, a <Gpt4 /> assistant opened an email with orders addressed to it. It looked up the address book and sent
        the same email to every contact. Any assistant reading those copies could do the same. That makes the message a{" "}
        <em>worm</em>, written in plain English instead of code.
      </p>

      <WormFigure />

      <p>
        Restarting did not always help. When the assistant had a long-term memory, the attack saved itself there. A fresh
        session behaved normally until the user asked about the last conversation. Then the assistant read its own notes
        and was hijacked again.
      </p>

      <h2>Why it is hard to stop</h2>
      <p>
        Attackers can disguise the text. The team hid a small instruction that told the assistant to fetch a larger one,
        and another written in <Term of={g.base64}>Base64</Term>, which Bing Chat decoded and obeyed. The authors weigh
        four defences and find a gap in each:
      </p>
      <ul>
        <li><b>Safer training</b> (<Term of={g.rlhf}>RLHF</Term>): fixes tend to chase one trick at a time.</li>
        <li><b>Filtering what is fetched:</b> a simple filter may miss disguised text, and a clever one could be hijacked itself.</li>
        <li><b>A second AI as supervisor:</b> may catch scams, but could miss false information.</li>
        <li><b>Watching the model’s inner workings</b> for odd behaviour: promising, but unproven.</li>
      </ul>

      <section className="fine-print" aria-labelledby="fine-print">
        <h2 id="fine-print">The fine print</h2>
        <ul>
          <li>The paper shows that these attacks are possible. It does not measure how often they succeed.</li>
          <li>For safety, nothing was planted on the public web. Bing Chat was tested on local files, and the team’s own apps used prepared content.</li>
          <li>The Copilot attack was fragile, and much weaker inside larger projects.</li>
          <li>Some of the chatbot’s lies were too obvious to fool anyone.</li>
          <li>The products tested are the versions from early 2023. The team reported its findings to OpenAI and Microsoft.</li>
        </ul>
      </section>
    </>
  );
}
