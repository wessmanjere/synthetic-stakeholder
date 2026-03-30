export default function StakeholderInput({ value, onChange }) {
  return (
    <div className="bg-white rounded-lg border border-demola-border p-6 shadow-sm">
      <label className="block font-heading font-semibold text-lg text-demola-dark mb-2">
        Define your stakeholder
      </label>
      <textarea
        className="w-full border border-demola-border rounded-lg p-4 font-body text-demola-body placeholder-demola-muted focus:outline-none focus:ring-2 focus:ring-demola-purple/40 focus:border-demola-purple resize-none"
        rows={3}
        placeholder={'Describe your stakeholder, e.g.:\n"Restaurant owner, 42 years old, living in Tampere"\n"Elementary school teacher, 28, Delhi"\n"Logistics manager, 55, Lagos"'}
        value={value}
        onChange={(e) => onChange(e.target.value)}
      />
    </div>
  );
}
