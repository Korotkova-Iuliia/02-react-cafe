import { clsx } from 'clsx';
import styles from './VoteOptions.module.css';
import type { Votes, VoteType } from '@/types/votes';

type VoteOptionsProps = {
  //   selectedCategory: FilterCategory;
  votes: Votes;
  onChoose: (category: VoteType) => void;
  onReset: () => void;
};

export function VoteOptions({ votes, onChoose, onReset }: VoteOptionsProps) {
  return (
    <div className={styles.container}>
      <button
        type="button"
        className={clsx(styles.button, styles.good)}
        onClick={() => onChoose('good')}
      >
        Good {votes.good}
      </button>
      <button
        type="button"
        className={clsx(styles.button, styles.neutral)}
        onClick={() => onChoose('neutral')}
      >
        Neutral {votes.neutral}
      </button>
      <button
        type="button"
        className={clsx(styles.button, styles.bad)}
        onClick={() => onChoose('bad')}
      >
        Bad {votes.bad}
      </button>
      <button
        type="button"
        className={clsx(styles.button, styles.reset)}
        onClick={() => onReset()}
      >
        Reset
      </button>
    </div>
  );
}
