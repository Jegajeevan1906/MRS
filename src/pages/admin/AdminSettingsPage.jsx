import { useState } from 'react';
import { Save, RotateCcw } from 'lucide-react';
import { useStore } from '../../context/StoreContext';
import { useToast } from '../../context/ToastContext';
import ConfirmDialog from '../../components/admin/ConfirmDialog';

export default function AdminSettingsPage() {
  const { settings, updateSettings, resetDemoData } = useStore();
  const { showToast } = useToast();

  const [announcementText, setAnnouncementText] = useState(
    settings.announcementText || ''
  );
  const [showAnnouncementBar, setShowAnnouncementBar] = useState(
    settings.showAnnouncementBar !== false
  );
  const [demoNoticeText, setDemoNoticeText] = useState(
    settings.demoNoticeText || ''
  );
  const [confirmResetOpen, setConfirmResetOpen] = useState(false);

  const handleSave = (e) => {
    e.preventDefault();
    updateSettings({
      announcementText: announcementText.trim(),
      showAnnouncementBar,
      demoNoticeText: demoNoticeText.trim(),
    });
    showToast('Website settings updated');
  };

  const handleReset = () => {
    resetDemoData();
    setConfirmResetOpen(false);
    showToast('Demo catalogue & settings restored to defaults', 'info');
  };

  return (
    <div className="max-w-3xl space-y-6">
      <div>
        <h1 className="font-display text-2xl font-bold text-navy-950">
          Website Settings
        </h1>
        <p className="mt-1 text-sm text-slate-600">
          Configure announcement banner text and storefront demo notices.
        </p>
      </div>

      <form
        onSubmit={handleSave}
        className="space-y-5 rounded-2xl border border-slate-200 bg-white p-6"
      >
        <label className="flex cursor-pointer items-center gap-2.5 text-sm font-semibold text-navy-950">
          <input
            type="checkbox"
            checked={showAnnouncementBar}
            onChange={(e) => setShowAnnouncementBar(e.target.checked)}
            className="rounded accent-navy-900"
          />
          Show Top Announcement Bar on Customer Website
        </label>

        <div>
          <label className="mb-1.5 block text-xs font-semibold text-slate-700">
            Announcement Bar Text
          </label>
          <input
            type="text"
            value={announcementText}
            onChange={(e) => setAnnouncementText(e.target.value)}
            className="w-full rounded-lg border border-slate-300 px-3.5 py-2.5 text-sm focus:border-navy-900 focus:outline-none"
          />
        </div>

        <div>
          <label className="mb-1.5 block text-xs font-semibold text-slate-700">
            Footer Demo Disclaimer Text
          </label>
          <textarea
            rows={2}
            value={demoNoticeText}
            onChange={(e) => setDemoNoticeText(e.target.value)}
            className="w-full rounded-lg border border-slate-300 px-3.5 py-2.5 text-sm focus:border-navy-900 focus:outline-none"
          />
        </div>

        <button
          type="submit"
          className="inline-flex items-center gap-2 rounded-lg bg-navy-900 px-5 py-2.5 text-xs font-semibold text-white hover:bg-navy-800"
        >
          <Save className="h-4 w-4" />
          Save Settings
        </button>
      </form>

      <div className="rounded-2xl border border-crimson-200 bg-crimson-50/50 p-6">
        <h2 className="font-display text-base font-bold text-navy-950">
          Reset Local Demo Data
        </h2>
        <p className="mt-1 text-xs text-slate-600">
          Restore all products, categories, advertisements, and settings back to the initial demonstration seed.
        </p>
        <button
          type="button"
          onClick={() => setConfirmResetOpen(true)}
          className="mt-4 inline-flex items-center gap-2 rounded-lg border border-crimson-300 bg-white px-4 py-2 text-xs font-semibold text-crimson-700 hover:bg-crimson-50"
        >
          <RotateCcw className="h-3.5 w-3.5" />
          Reset Demo Data
        </button>
      </div>

      <ConfirmDialog
        open={confirmResetOpen}
        title="Reset All Demo Data?"
        message="This will restore the initial product catalogue, categories, and clear custom advertisements in LocalStorage."
        confirmLabel="Reset Everything"
        onConfirm={handleReset}
        onCancel={() => setConfirmResetOpen(false)}
      />
    </div>
  );
}

