"use client";
import { useState } from "react";

export default function Home() {
  const [orgName, setOrgName] = useState("");
  const [mission, setMission] = useState("");
  const [projectDescription, setProjectDescription] = useState("");
  const [requestedAmount, setRequestedAmount] = useState("");
  const [grantorType, setGrantorType] = useState("");
  const [result, setResult] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [copied, setCopied] = useState(false);

  const generate = async () => {
    if (!orgName || !projectDescription) { setError("Please enter your organization name and project description."); return; }
    setLoading(true);
    setError("");
    setResult("");
    try {
      const res = await fetch("/api/generate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ inputs: { orgName, mission, projectDescription, requestedAmount, grantorType } }),
      });
      const data = await res.json();
      if (!res.ok) { setError(data.error || "Something went wrong."); return; }
      setResult(data.result || "");
    } catch { setError("Failed to generate grant proposal."); }
    finally { setLoading(false); }
  };

  const copyResult = () => {
    navigator.clipboard.writeText(result);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <main className="min-h-screen bg-gradient-to-br from-gray-900 via-gray-950 to-gray-900 text-gray-100">
      <header className="border-b border-pink-500/20 bg-gray-900/80 backdrop-blur-md sticky top-0 z-10">
        <div className="max-w-5xl mx-auto px-6 py-5 flex items-center gap-3">
          <span className="text-3xl">📝</span>
          <div>
            <h1 className="text-xl font-bold text-pink-400">AI Grant Proposal Writer</h1>
            <p className="text-xs text-gray-400">Budget & justification powered by DeepSeek AI</p>
          </div>
        </div>
      </header>

      <div className="max-w-5xl mx-auto px-6 py-10">
        <div className="text-center mb-10">
          <h2 className="text-4xl font-extrabold text-white">Write winning grant proposals 📝</h2>
          <p className="text-gray-400 text-sm max-w-lg mx-auto mt-2">
            Enter your organization and project details — get a complete grant budget and justification.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          <div className="bg-gray-800/60 border border-pink-500/20 rounded-2xl p-6 space-y-5">
            <h3 className="font-bold text-pink-400 text-sm uppercase tracking-wide">Grant Proposal Details</h3>

            <div>
              <label className="block text-xs font-semibold text-gray-300 mb-1.5">🏢 Organization Name *</label>
              <input type="text" value={orgName} onChange={(e) => setOrgName(e.target.value)}
                placeholder="Green Earth Foundation"
                className="w-full rounded-xl border border-gray-700 bg-gray-900 px-4 py-2.5 text-sm text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-pink-500" />
            </div>

            <div>
              <label className="block text-xs font-semibold text-gray-300 mb-1.5">🌟 Organization Mission</label>
              <textarea value={mission} onChange={(e) => setMission(e.target.value)}
                placeholder="e.g. To protect and restore urban ecosystems through community education..."
                rows={2}
                className="w-full rounded-xl border border-gray-700 bg-gray-900 px-4 py-2.5 text-sm text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-pink-500 resize-none" />
            </div>

            <div>
              <label className="block text-xs font-semibold text-gray-300 mb-1.5">📋 Project Description *</label>
              <textarea value={projectDescription} onChange={(e) => setProjectDescription(e.target.value)}
                placeholder="Describe the project you need funding for, its goals, activities, and expected outcomes..."
                rows={4}
                className="w-full rounded-xl border border-gray-700 bg-gray-900 px-4 py-2.5 text-sm text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-pink-500 resize-none" />
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-semibold text-gray-300 mb-1.5">💰 Requested Amount ($)</label>
                <input type="number" min="0" value={requestedAmount} onChange={(e) => setRequestedAmount(e.target.value)}
                  placeholder="50000"
                  className="w-full rounded-xl border border-gray-700 bg-gray-900 px-4 py-2.5 text-sm text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-pink-500" />
              </div>
              <div>
                <label className="block text-xs font-semibold text-gray-300 mb-1.5">🏛️ Funder Type</label>
                <input type="text" value={grantorType} onChange={(e) => setGrantorType(e.target.value)}
                  placeholder="e.g. NSF, NIH, foundation"
                  className="w-full rounded-xl border border-gray-700 bg-gray-900 px-4 py-2.5 text-sm text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-pink-500" />
              </div>
            </div>

            <button onClick={generate} disabled={loading}
              className="w-full py-3.5 rounded-xl bg-pink-500 hover:bg-pink-400 text-white font-bold text-sm shadow-lg hover:shadow-pink-500/25 transition-all disabled:opacity-60 flex items-center justify-center gap-2">
              {loading ? <><span className="animate-spin">⚙️</span> Writing proposal...</> : <>📝 Generate Proposal</>}
            </button>
            {error && <div className="bg-red-900/30 border border-red-700 rounded-xl px-4 py-3 text-sm text-red-400">{error}</div>}
          </div>

          <div>
            {result ? (
              <div className="bg-gray-800/60 border border-pink-500/20 rounded-2xl overflow-hidden">
                <div className="bg-gradient-to-r from-pink-600 to-rose-600 px-6 py-4 flex items-center justify-between">
                  <h3 className="text-white font-bold text-sm">📝 Grant Proposal</h3>
                  <button onClick={copyResult}
                    className="text-xs text-white/90 hover:text-white bg-white/20 hover:bg-white/30 px-3 py-1.5 rounded-lg transition-all">
                    {copied ? "✅ Copied!" : "📋 Copy"}
                  </button>
                </div>
                <div className="px-6 py-5">
                  <pre className="text-gray-300 text-sm whitespace-pre-wrap font-sans leading-relaxed">{result}</pre>
                </div>
              </div>
            ) : (
              <div className="bg-gray-800/60 border border-gray-700 rounded-2xl p-8 text-center h-full flex flex-col justify-center items-center">
                <span className="text-5xl mb-4">📝</span>
                <p className="text-base font-medium text-gray-400">No proposal yet</p>
                <p className="text-xs text-gray-500 mt-1">Enter your details and click Generate</p>
              </div>
            )}
          </div>
        </div>
        <p className="text-center text-xs text-gray-600 mt-10 pb-4">AI Grant Proposal Writer · {new Date().getFullYear()} · For educational purposes only</p>
      </div>
    </main>
  );
}
