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

    console.log(votes);
  }

  function resetVotes() {
    setVotes({
      good: 0,
      neutral: 0,
      bad: 0,
    });
    console.log('reset');
  }

  return (
    <div className={styles.app}>
      <CafeInfo />
      <VoteOptions votes={votes} onChoose={addVote} onReset={resetVotes} />
    </div>
  );
}
//
