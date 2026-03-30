import ReactMarkdown from 'react-markdown';

function splitResponse(text) {
  const sections = { early: '', skeptical: '', direction: '' };
  const earlyMatch = text.match(/###\s*🟢\s*Early Adopter\s*\n([\s\S]*?)(?=###\s*🔴|$)/);
  const skepticalMatch = text.match(/###\s*🔴\s*Skeptical Adopter\s*\n([\s\S]*?)(?=###\s*→|$)/);
  const directionMatch = text.match(/###\s*→\s*Direction Signal\s*\n([\s\S]*?)$/);

  if (earlyMatch) sections.early = earlyMatch[1].trim();
  if (skepticalMatch) sections.skeptical = skepticalMatch[1].trim();
  if (directionMatch) sections.direction = directionMatch[1].trim();

  // If parsing fails, return the whole text as early adopter section
  if (!sections.early && !sections.skeptical && !sections.direction) {
    return null;
  }
  return sections;
}

function RoleSetup({ text }) {
  // Extract role setup text before the first ### section
  const match = text.match(/^([\s\S]*?)(?=###\s*🟢)/);
  if (!match || !match[1].trim()) return null;
  return (
    <div className="bg-demola-bg-1 rounded-lg p-5 mb-5 border border-demola-border">
      <div className="feedback-markdown font-body text-demola-body">
        <ReactMarkdown>{match[1].trim()}</ReactMarkdown>
      </div>
    </div>
  );
}

export default function FeedbackResponse({ response, onNewQuestion }) {
  const sections = splitResponse(response);

  return (
    <div className="space-y-5">
      <RoleSetup text={response} />

      {sections ? (
        <>
          {/* Early Adopter */}
          {sections.early && (
            <div className="rounded-lg p-6 border-l-4 border-green-500 bg-green-50/60">
              <h3 className="font-heading font-semibold text-lg text-demola-dark mb-3 flex items-center gap-2">
                <span className="text-green-600 text-xl">🟢</span> Early Adopter
              </h3>
              <div className="feedback-markdown font-body text-demola-body">
                <ReactMarkdown>{sections.early}</ReactMarkdown>
              </div>
            </div>
          )}

          {/* Skeptical Adopter */}
          {sections.skeptical && (
            <div className="rounded-lg p-6 border-l-4 border-red-400 bg-red-50/60">
              <h3 className="font-heading font-semibold text-lg text-demola-dark mb-3 flex items-center gap-2">
                <span className="text-red-500 text-xl">🔴</span> Skeptical Adopter
              </h3>
              <div className="feedback-markdown font-body text-demola-body">
                <ReactMarkdown>{sections.skeptical}</ReactMarkdown>
              </div>
            </div>
          )}

          {/* Direction Signal */}
          {sections.direction && (
            <div className="rounded-lg p-6 border-l-4 border-demola-purple bg-demola-bg-4">
              <h3 className="font-heading font-semibold text-lg text-demola-dark mb-3 flex items-center gap-2">
                <span className="text-demola-purple">→</span> Direction Signal
              </h3>
              <div className="feedback-markdown font-body text-demola-body">
                <ReactMarkdown>{sections.direction}</ReactMarkdown>
              </div>
            </div>
          )}
        </>
      ) : (
        <div className="bg-white rounded-lg p-6 border border-demola-border">
          <div className="feedback-markdown font-body text-demola-body">
            <ReactMarkdown>{response}</ReactMarkdown>
          </div>
        </div>
      )}

      <div className="text-center pt-4">
        <button
          onClick={onNewQuestion}
          className="bg-white text-demola-purple border-2 border-demola-purple font-heading font-semibold px-8 py-3 rounded-lg hover:bg-demola-bg-4 transition-colors"
        >
          New Question
        </button>
      </div>
    </div>
  );
}
