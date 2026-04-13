"use client";

import { useState, useRef, DragEvent } from "react";
import Modal from "@/components/Modal";
import { useToast } from "@/components/Toast";

interface VerificationResult {
  status: "pass" | "warning" | "fail";
  field: string;
  detail: string;
  confidence: number;
}

interface DocumentAnalysis {
  docType: string;
  results: VerificationResult[];
  overallScore: number;
  processingTime: string;
}

const SAMPLE_ANALYSES: Record<string, DocumentAnalysis> = {
  passport: {
    docType: "Passport — Republic of Indonesia",
    processingTime: "1.2s",
    overallScore: 72,
    results: [
      { status: "pass", field: "Document Authenticity", detail: "Security features detected and validated. MRZ code consistent.", confidence: 98 },
      { status: "pass", field: "Photo Quality", detail: "Face clearly visible. Meets ICAO biometric standards.", confidence: 95 },
      { status: "warning", field: "Name Matching", detail: "Passport name 'AHMAD BIN RAZAK' differs from application 'AHMAD RAZAK'. Possible formatting issue.", confidence: 64 },
      { status: "pass", field: "Expiry Validation", detail: "Passport valid until 2028-03-15. Meets 18-month minimum requirement.", confidence: 99 },
      { status: "fail", field: "Date Cross-Check", detail: "Passport issue date (2024-01-10) is AFTER the medical certificate date (2023-11-20). Inconsistency detected.", confidence: 92 },
      { status: "pass", field: "Nationality Verification", detail: "Issuing country matches declared nationality.", confidence: 99 },
    ],
  },
  medical: {
    docType: "Medical Certificate — FOMEMA",
    processingTime: "0.8s",
    overallScore: 91,
    results: [
      { status: "pass", field: "Certificate Validity", detail: "Issued by authorized FOMEMA clinic. Registration number verified.", confidence: 97 },
      { status: "pass", field: "Examination Date", detail: "Within 3-month validity window.", confidence: 99 },
      { status: "pass", field: "Worker ID Match", detail: "Passport number on certificate matches application.", confidence: 96 },
      { status: "pass", field: "Medical Status", detail: "Worker declared FIT. All mandatory tests completed.", confidence: 98 },
      { status: "warning", field: "Clinic Cross-Reference", detail: "This clinic has processed 340 certificates this month (above average). Flagged for pattern monitoring.", confidence: 55 },
      { status: "pass", field: "Document Format", detail: "Standard FOMEMA template detected. No tampering indicators.", confidence: 94 },
    ],
  },
  contract: {
    docType: "Employment Contract",
    processingTime: "1.5s",
    overallScore: 85,
    results: [
      { status: "pass", field: "Employer Verification", detail: "Employer SSM number matches e-Pekerja registered entity.", confidence: 99 },
      { status: "pass", field: "Wage Compliance", detail: "Stated salary RM1,800/month meets minimum wage (RM1,500).", confidence: 97 },
      { status: "warning", field: "Working Hours", detail: "Contract states 54 hours/week. Exceeds standard 48 hours. Overtime clause present but vague.", confidence: 68 },
      { status: "pass", field: "Contract Duration", detail: "24-month duration within permitted range.", confidence: 99 },
      { status: "pass", field: "Signatures", detail: "Both employer and worker signatures detected.", confidence: 88 },
      { status: "fail", field: "Sector Mismatch", detail: "Contract specifies 'Construction' but employer quota approved for 'Manufacturing'. Sector mismatch.", confidence: 94 },
    ],
  },
};

const DOC_TYPES = [
  { id: "passport", label: "Passport", icon: "🛂" },
  { id: "medical", label: "Medical Certificate", icon: "🏥" },
  { id: "contract", label: "Employment Contract", icon: "📄" },
];

export default function DocumentVerification() {
  const [selectedDoc, setSelectedDoc] = useState<string | null>(null);
  const [analyzing, setAnalyzing] = useState(false);
  const [analysis, setAnalysis] = useState<DocumentAnalysis | null>(null);
  const [uploadedFile, setUploadedFile] = useState<string | null>(null);
  const [dragOver, setDragOver] = useState(false);
  const [reviewModal, setReviewModal] = useState(false);
  const [approveModal, setApproveModal] = useState(false);
  const [reviewNotes, setReviewNotes] = useState("");
  const [approvedItems, setApprovedItems] = useState<Set<number>>(new Set());
  const fileInputRef = useRef<HTMLInputElement>(null);
  const { showToast, ToastContainer } = useToast();

  function runAnalysis(docId: string, fileName?: string) {
    setSelectedDoc(docId);
    setUploadedFile(fileName || null);
    setAnalysis(null);
    setAnalyzing(true);
    setApprovedItems(new Set());
    setTimeout(() => {
      setAnalysis(SAMPLE_ANALYSES[docId]);
      setAnalyzing(false);
      showToast("AI analysis complete. Ready for review.", "success");
    }, 2500);
  }

  function handleFileUpload(file: File) {
    const ext = file.name.split(".").pop()?.toLowerCase();
    let docType = "passport"; // default
    const name = file.name.toLowerCase();
    if (name.includes("medical") || name.includes("fomema") || name.includes("health")) {
      docType = "medical";
    } else if (name.includes("contract") || name.includes("employment") || name.includes("agreement")) {
      docType = "contract";
    }
    showToast(`Uploaded: ${file.name} (${(file.size / 1024).toFixed(1)} KB)`, "info");
    runAnalysis(docType, file.name);
  }

  function handleDrop(e: DragEvent) {
    e.preventDefault();
    setDragOver(false);
    const file = e.dataTransfer.files[0];
    if (file) handleFileUpload(file);
  }

  function handleFileInput(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (file) handleFileUpload(file);
  }

  function handleRequestReview() {
    setReviewModal(true);
  }

  function submitReview() {
    const ref = "RVW-" + Math.random().toString(36).substring(2, 8).toUpperCase();
    showToast(`Review request ${ref} submitted to senior officer.`, "success");
    setReviewModal(false);
    setReviewNotes("");
  }

  function handleApprove() {
    setApproveModal(true);
  }

  function confirmApprove() {
    showToast("Document approved and forwarded for processing.", "success");
    setApproveModal(false);
    setTimeout(() => {
      resetAnalysis();
    }, 1500);
  }

  function toggleItemApproval(index: number) {
    setApprovedItems((prev) => {
      const next = new Set(prev);
      if (next.has(index)) next.delete(index);
      else next.add(index);
      return next;
    });
  }

  function resetAnalysis() {
    setSelectedDoc(null);
    setAnalysis(null);
    setAnalyzing(false);
    setUploadedFile(null);
    setApprovedItems(new Set());
  }

  return (
    <div className="max-w-6xl">
      <ToastContainer />

      {/* Review Modal */}
      <Modal open={reviewModal} onClose={() => setReviewModal(false)} title="Request Manual Review">
        <div className="space-y-4">
          <p className="text-sm text-gov-text">Submit this document for manual review by a senior officer. Please provide additional context.</p>
          <div>
            <label className="text-xs font-medium text-gov-text block mb-1">Priority Level</label>
            <select className="w-full border border-gov-border rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-gov-blue/30">
              <option>Normal — Standard review queue</option>
              <option>High — Expedited review (24hr)</option>
              <option>Urgent — Immediate attention required</option>
            </select>
          </div>
          <div>
            <label className="text-xs font-medium text-gov-text block mb-1">Review Notes</label>
            <textarea
              value={reviewNotes}
              onChange={(e) => setReviewNotes(e.target.value)}
              placeholder="Describe what needs to be reviewed and why..."
              className="w-full border border-gov-border rounded-lg px-3 py-2 text-sm h-24 resize-none focus:outline-none focus:ring-2 focus:ring-gov-blue/30"
            />
          </div>
          <div>
            <label className="text-xs font-medium text-gov-text block mb-1">Assign To</label>
            <select className="w-full border border-gov-border rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-gov-blue/30">
              <option>Auto-assign based on availability</option>
              <option>Officer Ahmad bin Hassan</option>
              <option>Officer Siti Nurhaliza</option>
              <option>Supervisor Lim Wei Ming</option>
            </select>
          </div>
          <div className="flex gap-2 pt-2">
            <button onClick={() => setReviewModal(false)} className="flex-1 gov-btn-secondary text-sm">Cancel</button>
            <button onClick={submitReview} className="flex-1 gov-btn-primary text-sm">Submit Review Request</button>
          </div>
        </div>
      </Modal>

      {/* Approve Modal */}
      <Modal open={approveModal} onClose={() => setApproveModal(false)} title="Confirm Document Approval">
        <div className="space-y-4">
          {analysis && (
            <>
              <div className="bg-amber-50 border border-amber-200 rounded-lg p-3">
                <div className="flex items-center gap-2 mb-1">
                  <svg className="w-4 h-4 text-amber-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01" />
                  </svg>
                  <p className="text-xs font-semibold text-amber-800">Review Summary</p>
                </div>
                <p className="text-xs text-amber-700">
                  {analysis.results.filter((r) => r.status === "fail").length} failed checks and{" "}
                  {analysis.results.filter((r) => r.status === "warning").length} warnings were detected.
                  By approving, you confirm you have reviewed these findings.
                </p>
              </div>
              <div className="space-y-2">
                {analysis.results.filter((r) => r.status !== "pass").map((r, i) => (
                  <label key={i} className="flex items-start gap-2 text-xs p-2 bg-gray-50 rounded-lg cursor-pointer hover:bg-gray-100 transition-colors">
                    <input
                      type="checkbox"
                      checked={approvedItems.has(i)}
                      onChange={() => toggleItemApproval(i)}
                      className="mt-0.5 rounded border-gray-300"
                    />
                    <div>
                      <span className="font-medium">{r.field}:</span>{" "}
                      <span className="text-gov-text">{r.detail}</span>
                    </div>
                  </label>
                ))}
              </div>
              <div>
                <label className="text-xs font-medium text-gov-text block mb-1">Officer Confirmation</label>
                <p className="text-[11px] text-gov-muted mb-2">I confirm I have reviewed all AI-flagged items and take responsibility for this approval.</p>
              </div>
              <div className="flex gap-2 pt-2">
                <button onClick={() => setApproveModal(false)} className="flex-1 gov-btn-secondary text-sm">Cancel</button>
                <button
                  onClick={confirmApprove}
                  disabled={approvedItems.size < analysis.results.filter((r) => r.status !== "pass").length}
                  className="flex-1 px-4 py-2 bg-emerald-600 text-white text-sm font-medium rounded-lg hover:bg-emerald-700 transition-colors disabled:opacity-40 disabled:cursor-not-allowed"
                >
                  Confirm Approval
                </button>
              </div>
              {approvedItems.size < analysis.results.filter((r) => r.status !== "pass").length && (
                <p className="text-[10px] text-gov-muted text-center">You must acknowledge all flagged items before approving</p>
              )}
            </>
          )}
        </div>
      </Modal>

      <div className="mb-8">
        <h1 className="text-2xl font-bold text-gov-navy">AI Document Verification</h1>
        <p className="text-sm text-gov-muted mt-1">Upload and analyze documents with AI-powered validation. All flags require human review.</p>
      </div>

      {!selectedDoc ? (
        <>
          {/* Upload Area */}
          <div
            onDragOver={(e) => { e.preventDefault(); setDragOver(true); }}
            onDragLeave={() => setDragOver(false)}
            onDrop={handleDrop}
            onClick={() => fileInputRef.current?.click()}
            className={`bg-white rounded-lg border-2 border-dashed p-12 text-center mb-8 cursor-pointer transition-all ${
              dragOver ? "border-gov-blue bg-gov-pale" : "border-gov-border hover:border-gov-blue hover:bg-gray-50"
            }`}
          >
            <input ref={fileInputRef} type="file" onChange={handleFileInput} accept=".pdf,.jpg,.jpeg,.png" className="hidden" />
            <svg className={`w-12 h-12 mx-auto mb-4 transition-colors ${dragOver ? "text-gov-blue" : "text-gray-300"}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M15 13l-3-3m0 0l-3 3m3-3v12" />
            </svg>
            <p className="text-sm text-gov-text font-medium">
              {dragOver ? "Drop your file here" : "Drag & drop documents here, or click to upload"}
            </p>
            <p className="text-xs text-gov-muted mt-1">Supports PDF, JPG, PNG — Max 10MB</p>
          </div>

          {/* Sample documents */}
          <h2 className="text-sm font-semibold text-gov-text mb-4">Or try with sample documents:</h2>
          <div className="grid grid-cols-3 gap-4">
            {DOC_TYPES.map((doc) => (
              <button key={doc.id} onClick={() => runAnalysis(doc.id)} className="bg-white rounded-lg border border-gov-border p-6 text-left hover:shadow-md hover:border-gov-blue transition-all group">
                <span className="text-3xl">{doc.icon}</span>
                <h3 className="text-sm font-semibold text-gov-navy mt-3 group-hover:text-gov-blue transition-colors">{doc.label}</h3>
                <p className="text-xs text-gov-muted mt-1">Click to run AI verification</p>
                <div className="mt-4 flex items-center gap-1 text-xs text-gov-blue font-medium opacity-0 group-hover:opacity-100 transition-opacity">
                  <span>Analyze</span>
                  <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                  </svg>
                </div>
              </button>
            ))}
          </div>

          {/* Stats */}
          <div className="mt-8 grid grid-cols-4 gap-4">
            {[
              { label: "Docs Verified Today", value: "1,247" },
              { label: "Auto-Approved", value: "1,089" },
              { label: "Flagged for Review", value: "142" },
              { label: "Avg Processing Time", value: "1.1s" },
            ].map((s) => (
              <div key={s.label} className="stat-card">
                <p className="text-xs text-gov-muted">{s.label}</p>
                <p className="text-xl font-bold text-gov-navy mt-1">{s.value}</p>
              </div>
            ))}
          </div>
        </>
      ) : (
        <div className="animate-fade-in">
          <button onClick={resetAnalysis} className="text-sm text-gov-blue hover:text-gov-navy mb-6 flex items-center gap-1">
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
            </svg>
            Back to documents
          </button>

          {uploadedFile && (
            <div className="bg-gov-pale border border-gov-border rounded-lg px-4 py-2 mb-4 flex items-center gap-2">
              <svg className="w-4 h-4 text-gov-blue" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15.172 7l-6.586 6.586a2 2 0 102.828 2.828l6.414-6.586a4 4 0 00-5.656-5.656l-6.415 6.585a6 6 0 108.486 8.486L20.5 13" />
              </svg>
              <span className="text-xs text-gov-navy font-medium">{uploadedFile}</span>
            </div>
          )}

          {analyzing ? (
            <div className="bg-white rounded-lg border border-gov-border p-16 text-center shadow-sm">
              <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-gov-pale mb-6">
                <svg className="w-8 h-8 text-gov-blue animate-spin" fill="none" viewBox="0 0 24 24">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
                </svg>
              </div>
              <h3 className="text-lg font-semibold text-gov-navy">AI Analyzing Document...</h3>
              <div className="mt-4 max-w-xs mx-auto space-y-2">
                {["Extracting text & metadata", "Validating security features", "Cross-referencing databases", "Generating compliance report"].map((step, i) => (
                  <div key={i} className="flex items-center gap-2 text-xs text-gov-muted animate-fade-in" style={{ animationDelay: `${i * 500}ms`, animationFillMode: "both" }}>
                    <svg className="w-3.5 h-3.5 text-gov-blue" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                    {step}
                  </div>
                ))}
              </div>
            </div>
          ) : analysis ? (
            <div className="space-y-6">
              {/* Summary Header */}
              <div className="bg-white rounded-lg border border-gov-border p-6 shadow-sm flex items-center justify-between">
                <div>
                  <p className="text-xs text-gov-muted">Document Type</p>
                  <h2 className="text-lg font-bold text-gov-navy">{analysis.docType}</h2>
                  <p className="text-xs text-gov-muted mt-1">Processed in {analysis.processingTime}</p>
                </div>
                <div className="text-center">
                  <div className={`text-3xl font-bold ${
                    analysis.overallScore >= 90 ? "text-emerald-600" :
                    analysis.overallScore >= 70 ? "text-amber-600" : "text-red-600"
                  }`}>{analysis.overallScore}</div>
                  <p className="text-xs text-gov-muted">Trust Score</p>
                </div>
              </div>

              {/* Results */}
              <div className="bg-white rounded-lg border border-gov-border shadow-sm overflow-hidden">
                <div className="px-6 py-4 border-b border-gov-border">
                  <h3 className="text-sm font-semibold text-gov-navy">Verification Results</h3>
                  <p className="text-xs text-gov-muted">
                    {analysis.results.filter((r) => r.status === "pass").length} passed,{" "}
                    {analysis.results.filter((r) => r.status === "warning").length} warnings,{" "}
                    {analysis.results.filter((r) => r.status === "fail").length} failed
                  </p>
                </div>
                <div className="divide-y divide-gray-50">
                  {analysis.results.map((result, i) => (
                    <div key={i} className="px-6 py-4 animate-slide-up" style={{ animationDelay: `${i * 100}ms` }}>
                      <div className="flex items-start gap-4">
                        <div className={`w-7 h-7 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5 ${
                          result.status === "pass" ? "bg-emerald-50" : result.status === "warning" ? "bg-amber-50" : "bg-red-50"
                        }`}>
                          {result.status === "pass" ? (
                            <svg className="w-4 h-4 text-emerald-600" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" /></svg>
                          ) : result.status === "warning" ? (
                            <svg className="w-4 h-4 text-amber-600" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-2.5L13.732 4c-.77-.833-1.964-.833-2.732 0L4.082 16.5c-.77.833.192 2.5 1.732 2.5z" /></svg>
                          ) : (
                            <svg className="w-4 h-4 text-red-600" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" /></svg>
                          )}
                        </div>
                        <div className="flex-1">
                          <div className="flex items-center gap-2">
                            <p className="text-sm font-medium text-gov-navy">{result.field}</p>
                            <span className={`text-[10px] font-medium px-2 py-0.5 rounded-full ${
                              result.status === "pass" ? "bg-emerald-50 text-emerald-700" : result.status === "warning" ? "bg-amber-50 text-amber-700" : "bg-red-50 text-red-700"
                            }`}>{result.status.toUpperCase()}</span>
                          </div>
                          <p className="text-xs text-gov-text mt-1">{result.detail}</p>
                          <div className="mt-2 flex items-center gap-2">
                            <div className="flex-1 h-1.5 bg-gray-100 rounded-full overflow-hidden max-w-[120px]">
                              <div className={`h-full rounded-full animate-progress ${
                                result.confidence >= 90 ? "bg-emerald-500" : result.confidence >= 70 ? "bg-amber-500" : "bg-red-500"
                              }`} style={{ width: `${result.confidence}%` }} />
                            </div>
                            <span className="text-[10px] text-gov-muted">{result.confidence}% confidence</span>
                          </div>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Action bar */}
              <div className="bg-amber-50 border border-amber-200 rounded-lg p-4 flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <svg className="w-5 h-5 text-amber-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01" />
                  </svg>
                  <p className="text-sm text-amber-800">AI analysis complete. <span className="font-semibold">Human review required</span> before any action is taken.</p>
                </div>
                <div className="flex gap-2">
                  <button onClick={handleRequestReview} className="gov-btn-secondary text-xs">
                    Request Review
                  </button>
                  <button onClick={handleApprove} className="gov-btn-primary text-xs">
                    Approve & Continue
                  </button>
                </div>
              </div>
            </div>
          ) : null}
        </div>
      )}
    </div>
  );
}
