import { useState, useRef } from 'react';

export default function PdfUpload({ onPdfText }) {
  const [fileName, setFileName] = useState('');
  const [fileSize, setFileSize] = useState('');
  const [error, setError] = useState('');
  const [uploading, setUploading] = useState(false);
  const [dragOver, setDragOver] = useState(false);
  const inputRef = useRef(null);

  async function handleFile(file) {
    setError('');
    if (!file) return;
    if (file.type !== 'application/pdf') {
      setError('Only PDF files are accepted');
      setFileName('');
      setFileSize('');
      onPdfText('');
      return;
    }

    setFileName(file.name);
    setFileSize((file.size / 1024).toFixed(1) + ' KB');
    setUploading(true);

    const formData = new FormData();
    formData.append('pdf', file);

    try {
      const res = await fetch('/api/upload-pdf', { method: 'POST', body: formData });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || 'Upload failed');
      onPdfText(data.text);
    } catch (err) {
      setError(err.message);
      onPdfText('');
    } finally {
      setUploading(false);
    }
  }

  function handleDrop(e) {
    e.preventDefault();
    setDragOver(false);
    const file = e.dataTransfer.files[0];
    handleFile(file);
  }

  function handleClear() {
    setFileName('');
    setFileSize('');
    setError('');
    onPdfText('');
    if (inputRef.current) inputRef.current.value = '';
  }

  return (
    <div className="bg-white rounded-lg border border-demola-border p-6 shadow-sm">
      <label className="block font-heading font-semibold text-lg text-demola-dark mb-1">
        Upload a document (PDF only)
      </label>
      <p className="text-sm text-demola-muted mb-4 font-body">
        Upload your presentation, concept document, or pitch deck
      </p>

      <div
        className={`border-2 border-dashed rounded-lg p-8 text-center cursor-pointer transition-colors ${
          dragOver
            ? 'border-demola-purple bg-demola-bg-4'
            : 'border-demola-border hover:border-demola-purple/50 hover:bg-demola-bg-1'
        }`}
        onDragOver={(e) => { e.preventDefault(); setDragOver(true); }}
        onDragLeave={() => setDragOver(false)}
        onDrop={handleDrop}
        onClick={() => inputRef.current?.click()}
      >
        <input
          ref={inputRef}
          type="file"
          accept=".pdf"
          className="hidden"
          onChange={(e) => handleFile(e.target.files[0])}
        />
        {uploading ? (
          <p className="text-demola-purple font-body">Uploading...</p>
        ) : fileName ? (
          <div className="flex items-center justify-center gap-3">
            <svg className="w-6 h-6 text-demola-purple flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
            </svg>
            <div className="text-left">
              <p className="font-semibold text-demola-dark font-body">{fileName}</p>
              <p className="text-xs text-demola-muted">{fileSize}</p>
            </div>
            <button
              onClick={(e) => { e.stopPropagation(); handleClear(); }}
              className="ml-2 text-demola-muted hover:text-red-500 transition-colors"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          </div>
        ) : (
          <div>
            <svg className="w-10 h-10 mx-auto text-demola-muted mb-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M15 13l-3-3m0 0l-3 3m3-3v12" />
            </svg>
            <p className="text-demola-muted font-body">
              Drop a PDF here or <span className="text-demola-purple font-semibold">browse</span>
            </p>
          </div>
        )}
      </div>

      {error && (
        <p className="mt-2 text-sm text-red-500 font-body">{error}</p>
      )}
    </div>
  );
}
