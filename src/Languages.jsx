import clsx from "clsx";
import { languages } from "./languageData";

export default function Languages({ wrongGuessLength }) {
  const langs = languages.map((item, index) => {
    const styles = { backgroundColor: item.backgroundColor, color: item.color };
    const remove = index < wrongGuessLength;
    return (
      <span
        key={index}
        style={styles}
        className={clsx("langchip", { lost: remove })}
      >
        {item.name}
      </span>
    );
  });
  return (
    <>
      <div className={"lang-container"}>{langs}</div>
    </>
  );
}
