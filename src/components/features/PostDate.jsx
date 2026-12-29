import { formatDateParts } from '../../utils/formatDate';

export default function PostDate({ post, showPublication = false }) {
  const { datePart, timePart } = formatDateParts(post.date);
  if (!post.workDate) {
    return <>{datePart}<span className="eyebrow-dot">•</span>{timePart}</>;
  }

  // Parse a calendar day locally so it never shifts to the previous day.
  const workDay = formatDateParts(`${post.workDate}T00:00:00`).datePart;
  return (
    <>
      Work <time dateTime={post.workDate}>{workDay}</time>
      {showPublication && (
        <><br />Posted <time dateTime={post.date}>{datePart}</time></>
      )}
    </>
  );
}
