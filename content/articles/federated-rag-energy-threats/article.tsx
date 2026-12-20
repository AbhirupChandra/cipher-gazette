import { Term } from "@/components/Term";
import meta from "./meta.json";
import { AlarmsFigure, LookupFigure } from "./figures";

const g = meta.glossary;
const Gpt4o = () => <span className="nowrap">GPT-4o</span>;
const Gpt35 = () => <span className="nowrap">GPT-3.5</span>;

export default function Story() {
  return (
    <>
      <p className="opening">
        An electricity grid is no longer just wires. Renewable sources, grid equipment and home devices now talk to each
        other in what engineers call the <Term of={g.ioe}>Internet of Energy</Term>. Every connected device is a possible
        way in for an attacker, and the devices write log lines all day.
      </p>
      <p>
        <Term of={g.llm}>Large language models</Term> are good at reading such text. But a general chatbot does not know
        what is normal on one particular network. Retraining it is costly, and pooling everyone’s logs is a privacy risk.
        A team led from the University of Exeter designed FeRAG to ease all three problems.
      </p>

      <h2>Look it up, don’t relearn it</h2>
      <p>
        FeRAG joins two ideas. <Term of={g.rag}>Retrieval-augmented generation</Term> lets an AI look things up before it
        answers. <Term of={g.federated}>Federated</Term> means the records stay with their owners. In ordinary federated
        learning, the sites train a shared model together. Here the AI is not retrained at all. The sites share search
        results instead.
      </p>
      <p>
        Each site turns its labelled log lines into <Term of={g.embedding}>embeddings</Term>, lists of numbers that place
        similar lines close together. It keeps them in its own searchable index and adds new lines as they arrive.
      </p>

      <p>
        When a new line arrives, every site is asked for its closest matches. Merging them takes care, because similarity
        scores from different sites may not be comparable. FeRAG uses{" "}
        <Term of={g.rrf}>reciprocal rank fusion</Term>, which looks at positions instead. From each list, a line earns
        <span className="nowrap">1 ÷ (a constant + its rank)</span>. The points are added up, so lines that several sites rank highly rise to the top.
      </p>

      <LookupFigure />

      <h2>What the team tested</h2>
      <p>
        The trial used logs from a Blue Gene/L supercomputer at Lawrence Livermore National Laboratory. People had marked
        7.34% of its 4.7 million lines as abnormal. The team sampled 10,000 lines. Of these, 8,000 became reference
        examples, shared unevenly among 30 simulated sites, and 2,000 were the test. Each site returned its five closest
        matches. Two OpenAI models, <Gpt35 /> Turbo and <Gpt4o />, took turns as the judge.
      </p>
      <p>
        On their own, both chatbots caught every problem, but only by flagging far too much. Just 12% of <Gpt4o />’s alarms
        were real. That share is its <Term of={g.precision}>precision</Term>. With FeRAG it rose to 76%, while{" "}
        <Term of={g.recall}>recall</Term>, the share of real problems caught, slipped only to 97%.
      </p>

      <AlarmsFigure />

      <p>
        By our own arithmetic, that is about 1,220 alarms falling to about 190 over the 2,000 test lines, with five of
        roughly 147 real problems missed. The table adds two earlier log-checking tools, LogPrompt and DeepLog.
      </p>

      <table className="numbers">
        <caption>How six detectors compared</caption>
        <thead><tr><th scope="col">Detector</th><th scope="col">Alarms that were real</th><th scope="col">Problems caught</th></tr></thead>
        <tbody>
          <tr><th scope="row">LogPrompt</th><td>25%</td><td>83%</td></tr>
          <tr><th scope="row">DeepLog</th><td>17%</td><td>94%</td></tr>
          <tr><th scope="row">GPT-3.5 alone</th><td>16%</td><td>100%</td></tr>
          <tr><th scope="row">GPT-3.5 + FeRAG</th><td>33%</td><td>100%</td></tr>
          <tr><th scope="row">GPT-4o alone</th><td>12%</td><td>100%</td></tr>
          <tr><th scope="row">GPT-4o + FeRAG</th><td>76%</td><td>97%</td></tr>
        </tbody>
      </table>

      <p>
        Rare but harmless events, such as scheduler restarts, often fooled DeepLog, and <Gpt35 /> on its own. The few problems that <Gpt4o /> with FeRAG missed looked routine, such as repeated login attempts. That is
        an awkward gap, since repeated logins can also be someone guessing passwords.
      </p>
      <p>
        How much should each site send? Three matches worked far better than one, and five better still. Ten added little
        and gave the AI more to read, so the team chose five.
      </p>

      <h2>How private is it?</h2>
      <p>
        The full archives never leave their owners. But every new log line is sent to all the sites, and the closest
        matches travel back to the central server: up to 150 snippets per question in this test. The paper calls the
        design private, but does not measure what those snippets could give away.
      </p>
      <p>
        Next on the authors’ list: coping with mismatched log formats, adding sensor readings and other data that isn’t
        text, and cutting the network traffic that all this fetching creates.
      </p>

      <section className="fine-print" aria-labelledby="fine-print">
        <h2 id="fine-print">The fine print</h2>
        <ul>
          <li>No energy equipment was involved. The logs came from one supercomputer, and the labels mark abnormal lines, not proven attacks.</li>
          <li>The 30 sites were simulated. Real devices write logs in very different formats, which the authors list as an open problem.</li>
          <li>FeRAG was not compared with one shared archive, so we can’t tell what splitting the records costs. Specialist security models were left out because, the authors say, they don’t suit this setup.</li>
          <li>FeRAG had labelled examples to consult, and someone has to label them. The chatbots alone had none.</li>
          <li>The paper promises efficiency, but gives no timings or running costs.</li>
          <li>About one alarm in four was still false.</li>
        </ul>
      </section>
    </>
  );
}
