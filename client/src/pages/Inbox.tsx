import { useEffect, useState } from 'react';
import api from '../services/api';
import { Loader2, Plus, Sparkles } from 'lucide-react';
import clsx from 'clsx';

export default function Inbox() {
  const [feedback, setFeedback] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showModal, setShowModal] = useState(false);
  const [newText, setNewText] = useState('');
  const [submitting, setSubmitting] = useState(false);

  const fetchFeedback = async () => {
    try {
      const { data } = await api.get('/feedback');
      setFeedback(data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { fetchFeedback(); }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    try {
      await api.post('/feedback', { rawText: newText });
      setNewText('');
      setShowModal(false);
      fetchFeedback(); // Refresh
    } catch (err) {
      console.error(err);
    } finally {
      setSubmitting(false);
    }
  };

  const getSentimentColor = (sentiment: string) => {
    switch(sentiment) {
      case 'POSITIVE': return 'text-emerald-700 bg-emerald-100 dark:text-emerald-400 dark:bg-emerald-500/20 border-emerald-200 dark:border-emerald-500/30';
      case 'NEGATIVE': return 'text-red-700 bg-red-100 dark:text-red-400 dark:bg-red-500/20 border-red-200 dark:border-red-500/30';
      default: return 'text-slate-700 bg-slate-100 dark:text-slate-400 dark:bg-slate-500/20 border-slate-200 dark:border-slate-500/30';
    }
  };

  return (
    <div className="max-w-6xl mx-auto h-full flex flex-col">
      <div className="flex justify-between items-center mb-8">
        <div>
          <h1 className="text-3xl font-bold text-slate-900 dark:text-white">Inbox</h1>
          <p className="text-slate-500 dark:text-slate-400 mt-1">Review AI-categorized customer feedback.</p>
        </div>
        <button onClick={() => setShowModal(true)} className="flex items-center space-x-2 bg-indigo-600 hover:bg-indigo-700 text-white px-4 py-2 rounded-xl font-medium transition-colors">
          <Plus className="w-5 h-5" />
          <span>Add Feedback</span>
        </button>
      </div>

      {loading ? (
        <div className="flex-1 flex items-center justify-center"><Loader2 className="w-8 h-8 animate-spin text-indigo-500" /></div>
      ) : (
        <div className="bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-2xl shadow-sm overflow-hidden">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-slate-50 dark:bg-slate-700/50 border-b border-slate-200 dark:border-slate-700">
                <th className="py-4 px-6 text-xs font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wider">Feedback</th>
                <th className="py-4 px-6 text-xs font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wider">Category</th>
                <th className="py-4 px-6 text-xs font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wider">Sentiment</th>
                <th className="py-4 px-6 text-xs font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wider">Tags</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200 dark:divide-slate-700">
              {feedback.map((item: any) => (
                <tr key={item._id} className="hover:bg-slate-50 dark:hover:bg-slate-700/30 transition-colors">
                  <td className="py-4 px-6 max-w-md">
                    <p className="text-slate-900 dark:text-slate-100 font-medium truncate">{item.rawText}</p>
                    <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">{new Date(item.createdAt).toLocaleString()}</p>
                  </td>
                  <td className="py-4 px-6">
                    <span className="text-xs font-bold px-2.5 py-1 rounded-md border border-slate-200 dark:border-slate-600 bg-slate-100 dark:bg-slate-700 text-slate-700 dark:text-slate-300">
                      {item.aiInsights.category}
                    </span>
                  </td>
                  <td className="py-4 px-6">
                    <span className={clsx('text-xs font-bold px-2.5 py-1 rounded-md border', getSentimentColor(item.aiInsights.sentiment))}>
                      {item.aiInsights.sentiment}
                    </span>
                  </td>
                  <td className="py-4 px-6">
                    <div className="flex flex-wrap gap-1">
                      {item.aiInsights.keywords.slice(0,3).map((kw: string) => (
                        <span key={kw} className="text-xs bg-indigo-50 text-indigo-600 dark:bg-indigo-500/10 dark:text-indigo-400 px-2 py-0.5 rounded">#{kw}</span>
                      ))}
                    </div>
                  </td>
                </tr>
              ))}
              {feedback.length === 0 && (
                <tr><td colSpan={4} className="py-12 text-center text-slate-500">No feedback yet. Add some to see AI insights.</td></tr>
              )}
            </tbody>
          </table>
        </div>
      )}

      {showModal && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50 p-4">
          <div className="bg-white dark:bg-slate-800 w-full max-w-lg rounded-2xl shadow-xl border border-slate-200 dark:border-slate-700 overflow-hidden">
            <div className="p-6 border-b border-slate-200 dark:border-slate-700 flex justify-between items-center">
              <h2 className="text-lg font-bold text-slate-900 dark:text-white flex items-center space-x-2">
                <Sparkles className="w-5 h-5 text-indigo-500" />
                <span>Submit Feedback</span>
              </h2>
            </div>
            <form onSubmit={handleSubmit} className="p-6 space-y-4">
              <div>
                <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">Customer Quote or Issue</label>
                <textarea required rows={4} value={newText} onChange={(e) => setNewText(e.target.value)} className="w-full px-4 py-3 rounded-xl border border-slate-200 dark:border-slate-600 bg-slate-50 dark:bg-slate-900 text-slate-900 dark:text-white focus:ring-2 focus:ring-indigo-500 outline-none resize-none placeholder-slate-400" placeholder="e.g., The dark mode contrast is terrible, my eyes hurt!"></textarea>
              </div>
              <div className="flex space-x-3 justify-end pt-4">
                <button type="button" onClick={() => setShowModal(false)} className="px-4 py-2 text-slate-600 dark:text-slate-300 font-medium hover:bg-slate-100 dark:hover:bg-slate-700 rounded-xl transition-colors">Cancel</button>
                <button type="submit" disabled={submitting} className="flex items-center space-x-2 px-6 py-2 bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl font-medium transition-colors disabled:opacity-70">
                  {submitting ? <Loader2 className="w-5 h-5 animate-spin" /> : <span>Analyze & Save</span>}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
