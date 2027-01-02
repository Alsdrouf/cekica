import type { RoomView } from "@api/contract";
import type { ReactElement } from "react";

import classes from "@/components/game.module.css";
import { PixelAvatar } from "@/components/pixel-avatar";

const LETTERS = ["A", "B", "C", "D", "E", "F"] as const;

type ChoicesProps = {
  room: RoomView;
  /** Pour qui peut répondre ici. */
  onChoose?: (choice: number) => void;
  /** Sur un téléphone, une réponse par ligne. */
  isPhone?: boolean;
};

/** Les quatre réponses, sur le grand écran comme sur les téléphones. */
export function Choices({
  room: { question, answer, me, isPaused, settings, players },
  onChoose,
  isPhone = false,
}: ChoicesProps): ReactElement | null {
  if (!question?.choices) return null;
  const hasChosen: boolean = me !== null && me.choice !== null;
  return (
    <div
      className={classes["choices"]}
      data-big={isPhone || undefined}
      // L'image prend déjà la moitié du téléphone.
      data-pairs={(isPhone && settings.onPhones) || undefined}
    >
      {question.choices.map((choice, index): ReactElement => {
        const isRight: boolean = answer?.choice === index;
        const isOut: boolean =
          (answer !== null && !isRight) ||
          (me?.removed.includes(index) ?? false) ||
          (answer === null && question.out.includes(index)) ||
          (hasChosen && answer === null && me?.choice !== index);
        const picks = answer?.picks[index] ?? 0;
        const allies = players.filter(({ id }) =>
          me?.allies.some((ally) => ally.id === id && ally.choice === index),
        );
        const content: ReactElement = (
          <>
            <span className={classes["letter"]}>{LETTERS[index]}</span>
            <span className={classes["choiceText"]}>{choice}</span>
            {allies.length > 0 && (
              <span className={classes["allies"]}>
                {allies.map(({ id, name, avatar }) => (
                  <span key={id}>
                    <PixelAvatar seed={avatar} size={22} />
                    {name}
                  </span>
                ))}
              </span>
            )}
            {answer !== null && !onChoose && picks > 0 && (
              <span className={classes["picks"]}>{picks}</span>
            )}
          </>
        );
        const shared = {
          className: classes["choice"] ?? "",
          "data-choice": index,
          "data-out": isOut || undefined,
          "data-right": isRight || undefined,
        };
        return onChoose ? (
          <button
            key={choice}
            type="button"
            {...shared}
            aria-pressed={me?.choice === index}
            disabled={hasChosen || isOut || isPaused || answer !== null}
            onClick={(): void => onChoose(index)}
          >
            {content}
          </button>
        ) : (
          <div key={choice} {...shared}>
            {content}
          </div>
        );
      })}
    </div>
  );
}
