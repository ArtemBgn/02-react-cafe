import { useState } from "react";
import type { VoteType, Votes } from "../../types/votes";
import css from "./App.module.css";
import CafeInfo from "../CafeInfo/CafeInfo";
import { VoteOptions } from "../VoteOptions/VoteOptions";
import { VoteStats } from "../VoteStats/VoteStats";
import { Notification } from "../Notification/Notification";
// import clsx from "clsx";

function App() {
  const [canReset, setCanReset] = useState<boolean>(false);
  const [votes, setVotes] = useState<Votes>({
    good: 0,
    neutral: 0,
    bad: 0,
  });
  function handleVote(type: VoteType): void {
    setVotes({ ...votes, [type]: votes[type] + 1 });
    setCanReset(true);
  }
  function resetVotes(): void {
    setVotes({
      good: 0,
      neutral: 0,
      bad: 0,
    });
    setCanReset(false);
  }
  const totalVotes = votes.good + votes.neutral + votes.bad;
  const positiveRate = totalVotes
    ? Math.round((votes.good / totalVotes) * 100)
    : 0;
  return (
    <div className={css.app}>
      <CafeInfo />
      <VoteOptions
        onVote={handleVote}
        onReset={() => {
          resetVotes();
        }}
        canReset={canReset}
      />
      {totalVotes ? (
        <VoteStats
          votes={votes}
          totalVotes={totalVotes}
          positiveRate={positiveRate}
        />
      ) : (
        <Notification />
      )}
    </div>
  );
}

export default App;
