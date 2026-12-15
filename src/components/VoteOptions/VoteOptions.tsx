import { clsx } from 'clsx';
import styles from './VoteOptions.module.css';
import type { VoteType } from '@/types/votes';

type VoteOptionsProps = {
  onVote: (type: VoteType) => void;
  onReset: () => void;
  canReset: boolean;
};

export function VoteOptions({ onVote, onReset, canReset }: VoteOptionsProps) {
  return (
    <div className={styles.container}>
      <button
        type="button"
        className={clsx(styles.button, styles.good)}
        onClick={() => onVote('good')}
      >
        Good
      </button>
      <button
        type="button"
        className={clsx(styles.button, styles.neutral)}
        onClick={() => onVote('neutral')}
      >
        Neutral
      </button>
      <button
        type="button"
        className={clsx(styles.button, styles.bad)}
        onClick={() => onVote('bad')}
      >
        Bad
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
