import { clsx } from 'clsx';
import styles from './VoteOptions.module.css';
import type { Votes, VoteType } from '@/types/votes';

type VoteOptionsProps = {
  votes: Votes;
  onVote: (type: VoteType) => void;
  onReset: () => void;
  canReset: boolean;
};

export function VoteOptions({
  votes,
  onVote,
  onReset,
  canReset = true,
}: VoteOptionsProps) {
  if (votes.good === 0 && votes.neutral === 0 && votes.bad === 0) {
    canReset = false;
  }

  return (
    <div className={styles.container}>
      <button
        type="button"
        className={clsx(styles.button, styles.good)}
        onClick={() => onVote('good')}
      >
        Good {votes.good}
      </button>
      <button
        type="button"
        className={clsx(styles.button, styles.neutral)}
        onClick={() => onVote('neutral')}
      >
        Neutral {votes.neutral}
      </button>
      <button
        type="button"
        className={clsx(styles.button, styles.bad)}
        onClick={() => onVote('bad')}
      >
        Bad {votes.bad}
      </button>

      {canReset && (
        <button
          type="button"
          className={clsx(styles.button, styles.reset)}
          onClick={() => onReset()}
        >
          Reset
        </button>
      )}
    </div>
  );
}
