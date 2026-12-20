import { FiArrowUpRight } from "react-icons/fi";
import Icon from "./Icon";
import snapshot from "../data/leetcode-snapshot.json";
import Heatmap from "./Heatmap";

const query = `query Activity($year: Int!, $previous: Int!) {
  matchedUser(username: "adityan05") {
    submitStatsGlobal { acSubmissionNum { difficulty count } }
    current: userCalendar(year: $year) { submissionCalendar }
    prior: userCalendar(year: $previous) { submissionCalendar }
  }
}`;

// LeetCode keys each day's submission count by its UTC midnight in seconds.
async function getActivity(profile) {
  const today = new Date();
  const year = today.getUTCFullYear();

  try {
    const response = await fetch("https://leetcode.com/graphql/", {
      method: "POST",
      headers: { "Content-Type": "application/json", Referer: profile },
      body: JSON.stringify({ query, variables: { year, previous: year - 1 } }),
      next: { revalidate: 21600 },
      signal: AbortSignal.timeout(4500),
    });
    if (!response.ok) return snapshot;
    const { data, errors } = await response.json();
    if (errors?.length) return snapshot;
    const { prior, current, submitStatsGlobal } = data.matchedUser;
    const solved = submitStatsGlobal.acSubmissionNum.find((group) => group.difficulty === "All")?.count;
    if (!Number.isSafeInteger(solved) || solved < 0) return snapshot;
    const calendar = {
      ...JSON.parse(prior.submissionCalendar),
      ...JSON.parse(current.submissionCalendar),
    };

    const end = today.toISOString().slice(0, 10);
    const last = Date.parse(end) / 1000;
    const days = Array.from({ length: 365 }, (_, i) => calendar[last - (364 - i) * 86400] ?? 0);
    if (!days.every((n) => Number.isSafeInteger(n) && n >= 0) || !days.some(Boolean)) {
      return snapshot;
    }
    return { end, days, solved };
  } catch {
    // A timed-out or invalid response should never replace the grid with fake zeros.
    return snapshot;
  }
}

export default async function LeetCode({ profile }) {
  const { days, end, solved } = await getActivity(profile);
  const active = days.filter(Boolean).length;

  return (
    <section className="ruled activity" aria-labelledby="activity-title">
      <div className="section-heading">
        <h2 id="activity-title">
          <a href={profile} target="_blank" rel="noreferrer">
            <Icon name="SiLeetcode" /> LeetCode <FiArrowUpRight aria-hidden="true" />
          </a>
        </h2>
        <p>{solved} problems solved · {active} active days</p>
      </div>
      <Heatmap days={days} end={end} />
    </section>
  );
}
