import styles from './App.module.css';
import type { Votes, VoteType } from '@/types/votes';
import { CafeInfo } from '@/components/CafeInfo/CafeInfo';
import { VoteOptions } from '@/components/VoteOptions/VoteOptions';
import { useState } from 'react';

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

  return (
    <div className={styles.app}>
      <CafeInfo />
      <VoteOptions
        votes={votes}
        onVote={addVote}
        onReset={resetVotes}
        canReset={true}
      />
    </div>
  );
}
//
