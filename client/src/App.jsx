import { useState, useRef, useEffect } from 'react';
import Header from './components/Header.jsx';
import StakeholderInput from './components/StakeholderInput.jsx';
import ConceptInput from './components/ConceptInput.jsx';
import PdfUpload from './components/PdfUpload.jsx';
import DemoLink from './components/DemoLink.jsx';
import FeedbackResponse from './components/FeedbackResponse.jsx';
import Footer from './components/Footer.jsx';

function LoadingDots() {
  return (
    <div className="flex items-center justify-center gap-2 py-12">
      <span className="loading-dot w-3 h-3 rounded-full bg-demola-purple inline-block" />
      <span className="loading-dot w-3 h-3 rounded-full bg-demola-purple inline-block" />
      <span className="loading-dot w-3 h-3 rounded-full bg-demola-purple inline-block" />
    </div>
  );
}

export default function App() {
  const [stakeholder, setStakeholder] = useState('');
  const [concept, setConcept] = useState('');
  const [pdfText, setPdfText] = useState('');
  const [demoLink, setDemoLink] = useState('');
  const [loading, setLoading] = useState(false);
  const [response, setResponse] = useState('');
  const [conversationHistory, setConversationHistory] = useState([]);
  const [error, setError] = useState('');
  const responseRef = useRef(null);

  useEffect(() => {
    if (response && responseRef.current) {
      responseRef.current.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }, [response]);

  async function handleSubmit() {
    if (!stakeholder.trim()) return;
    setLoading(true);
    setError('');
    setResponse('');

    try {
      const res = await fetch('/api/feedback', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          stakeholderProfile: stakeholder,
          concept,
          pdfText,
          demoLink,
          conversationHistory,
        }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || 'Request failed');

      setResponse(data.response);

      // Update conversation history
      const userMsg = concept || pdfText || demoLink
        ? `[Stakeholder: ${stakeholder}] ${concept}`
        : `[Stakeholder: ${stakeholder}]`;
      setConversationHistory((prev) => [
        ...prev,
        { role: 'user', content: userMsg },
        { role: 'assistant', content: data.response },
      ]);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }

  function handleNewQuestion() {
    setConcept('');
    setPdfText('');
    setDemoLink('');
    setResponse('');
    setError('');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  const canSubmit = stakeholder.trim().length > 0 && !loading;

  return (
    <div className="min-h-screen bg-demola-bg-1">
      <div className="max-w-[1000px] mx-auto px-4 sm:px-6">
        <Header />

        <div className="space-y-6 pb-8">
          {/* Stakeholder profile */}
          <StakeholderInput value={stakeholder} onChange={setStakeholder} />

          {/* Input methods */}
          <div className="space-y-4">
            <h2 className="font-heading font-semibold text-xl text-demola-dark">
              Provide your concept
            </h2>
            <ConceptInput value={concept} onChange={setConcept} />

            <div className="grid md:grid-cols-2 gap-4">
              <PdfUpload onPdfText={setPdfText} />
              <DemoLink value={demoLink} onChange={setDemoLink} />
            </div>
          </div>

          {/* Submit */}
          <div className="text-center pt-2">
            <button
              onClick={handleSubmit}
              disabled={!canSubmit}
              className={`font-heading font-semibold text-lg px-10 py-4 rounded-lg text-white transition-all ${
                canSubmit
                  ? 'bg-demola-purple hover:bg-demola-purple-light shadow-md hover:shadow-lg'
                  : 'bg-demola-border cursor-not-allowed'
              }`}
            >
              {loading ? 'Getting feedback...' : 'Get Stakeholder Feedback'}
            </button>
          </div>

          {/* Error */}
          {error && (
            <div className="bg-red-50 border border-red-200 rounded-lg p-4 text-center">
              <p className="text-red-600 font-body">{error}</p>
            </div>
          )}

          {/* Loading */}
          {loading && (
            <div className="bg-white rounded-lg border border-demola-border p-6 shadow-sm">
              <p className="text-center text-demola-muted font-body mb-2">
                Your stakeholder is thinking...
              </p>
              <LoadingDots />
            </div>
          )}

          {/* Response */}
          {response && (
            <div ref={responseRef}>
              <h2 className="font-heading font-semibold text-xl text-demola-dark mb-4">
                Stakeholder Feedback
              </h2>
              <FeedbackResponse response={response} onNewQuestion={handleNewQuestion} />
            </div>
          )}
        </div>

        <Footer />
      </div>
    </div>
  );
}
