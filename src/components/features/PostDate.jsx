import { formatDateParts } from '../../utils/formatDate';

export default function PostDate({ post }) {
  if (!post.workDate) {
    const { datePart, timePart } = formatDateParts(post.date);
    return <>{datePart}<span className="eyebrow-dot">•</span>{timePart}</>;
  }

  // Parse a calendar day locally so it never shifts to the previous day.
  const workDay = formatDateParts(`${post.workDate}T00:00:00`).datePart;
  return <time dateTime={post.workDate}>{workDay}</time>;
}
