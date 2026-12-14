import seals from '../docs/design/screens/r3-carimbos.svg?url';

type CitySealProps = {
  id: string;
  className?: string;
};

/** The city name is announced by the adjacent label. */
export default function CitySeal({ id, className }: CitySealProps) {
  return (
    <svg className={className} width="56" height="56" viewBox="0 0 64 64" aria-hidden="true" focusable="false">
      <use href={seals + '#' + id} width="64" height="64" />
    </svg>
  );
}
