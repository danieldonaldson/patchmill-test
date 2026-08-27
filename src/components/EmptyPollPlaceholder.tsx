export default function EmptyPollPlaceholder() {
  return (
    <div className="placeholder">
      <p className="placeholder-title">No polls yet</p>
      <p>
        Poll creation and results will appear here. When a poll exists, its
        options and the current winner will show in this area.
      </p>
    </div>
  );
}
