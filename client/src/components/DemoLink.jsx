export default function DemoLink({ value, onChange }) {
  return (
    <div className="bg-white rounded-lg border border-demola-border p-6 shadow-sm">
      <label className="block font-heading font-semibold text-lg text-demola-dark mb-1">
        Link to your demo or prototype
      </label>
      <p className="text-sm text-demola-muted mb-4 font-body">
        The AI will note this link but cannot visit it — describe what's there in the concept box above
      </p>
      <input
        type="url"
        className="w-full border border-demola-border rounded-lg p-4 font-body text-demola-body placeholder-demola-muted focus:outline-none focus:ring-2 focus:ring-demola-purple/40 focus:border-demola-purple"
        placeholder="https://your-demo-url.com"
        value={value}
        onChange={(e) => onChange(e.target.value)}
      />
    </div>
  );
}
