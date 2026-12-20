import sprite from "../icons.svg";

export default function Icon({ name }) {
  return (
    <svg aria-hidden="true" width="1em" height="1em">
      <use href={`${sprite.src}#${name}`} />
    </svg>
  );
}
