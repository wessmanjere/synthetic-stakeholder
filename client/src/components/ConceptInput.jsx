export default function ConceptInput({ value, onChange }) {
  return (
    <div className="bg-white rounded-lg border border-demola-border p-6 shadow-sm">
      <label className="block font-heading font-semibold text-lg text-demola-dark mb-2">
        Your concept or question
      </label>
      <textarea
        className="w-full border border-demola-border rounded-lg p-4 font-body text-demola-body placeholder-demola-muted focus:outline-none focus:ring-2 focus:ring-demola-purple/40 focus:border-demola-purple resize-none"
        rows={6}
        placeholder="Describe your concept, paste your pitch, or ask a question..."
        value={value}
        onChange={(e) => onChange(e.target.value)}
      />
    </div>
  );
}
