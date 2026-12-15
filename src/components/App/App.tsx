import styles from './App.module.css';
import { useState } from 'react';

import type { Votes, VoteType } from '@/types/votes';

import { CafeInfo } from '@/components/CafeInfo/CafeInfo';
import { VoteOptions } from '@/components/VoteOptions/VoteOptions';
import { VoteStats } from '@/components/VoteStats/VoteStats';
import { Notification } from '@/components/Notification/Notification';

export function App() {
  const [votes, setVotes] = useState<Votes>({
    good: 0,
    neutral: 0,
    bad: 0,
  });

  function addVote(type: VoteType) {
    setVotes({ ...votes, [type]: votes[type] + 1 });
    console.log(votes[type]);
  }

  function resetVotes() {
    setVotes({
      good: 0,
      neutral: 0,
      bad: 0,
    });
  }
  const totalVotes = votes.good + votes.neutral + votes.bad;
  const positiveRate = totalVotes
    ? Math.round((votes.good / totalVotes) * 100)
    : 0;
  return (
    <div className={styles.app}>
      <CafeInfo />
      <VoteOptions
        votes={votes}
        onVote={addVote}
        onReset={resetVotes}
        canReset={totalVotes > 0}
      />

      {totalVotes > 0 ? (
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
//
