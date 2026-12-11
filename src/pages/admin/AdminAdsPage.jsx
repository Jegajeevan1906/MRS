import { useState, useMemo } from 'react';
import {
  Plus,
  Edit3,
  Trash2,
  Eye,
  Power,
  ArrowUp,
  ArrowDown,
  Megaphone,
  CheckCircle2,
} from 'lucide-react';
import { useStore } from '../../context/StoreContext';
import { useToast } from '../../context/ToastContext';
import MediaRenderer from '../../components/MediaRenderer';
import AdEditorModal from '../../components/admin/AdEditorModal';
import ConfirmDialog from '../../components/admin/ConfirmDialog';
import { AdPopupContent } from '../../components/AdPopupModal';

export default function AdminAdsPage() {
  const {
    ads,
    activeAds,
    addAd,
    updateAd,
    deleteAd,
    toggleAdActive,
    selectSingleActiveAd,
  } = useStore();
  const { showToast } = useToast();

  const [editorOpen, setEditorOpen] = useState(false);
  const [editingAd, setEditingAd] = useState(null);
  const [previewAd, setPreviewAd] = useState(null);
  const [deleteTarget, setDeleteTarget] = useState(null);

  const sortedAds = useMemo(
    () =>
      [...ads].sort((a, b) => {
        const pa = Number(a.priority) || 99;
        const pb = Number(b.priority) || 99;
        if (pa !== pb) return pa - pb;
        return (b.updatedAt || 0) - (a.updatedAt || 0);
      }),
    [ads]
  );

  const handleSave = (data) => {
    if (editingAd) {
      updateAd(editingAd.id, data);
      showToast(`Updated advertisement "${data.name}"`);
    } else {
      addAd(data);
      showToast(`Created advertisement "${data.name}"`);
    }
    setEditorOpen(false);
    setEditingAd(null);
  };

  const handlePriorityStep = (ad, delta) => {
    const nextPriority = Math.max(1, (Number(ad.priority) || 1) + delta);
    updateAd(ad.id, { priority: nextPriority });
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="font-display text-2xl font-bold text-navy-950">
            Advertisement Management
          </h1>
          <p className="mt-1 text-sm text-slate-600">
            Multiple ads can stay active at the same time — each ad remains live until you turn it off. ({activeAds.length} currently active)
          </p>
        </div>

        <button
          type="button"
          onClick={() => {
            setEditingAd(null);
            setEditorOpen(true);
          }}
          className="inline-flex items-center gap-2 rounded-lg bg-crimson-600 px-5 py-2.5 text-sm font-semibold text-white shadow-sm hover:bg-crimson-700"
        >
          <Plus className="h-4 w-4" />
          Create Advertisement
        </button>
      </div>

      {sortedAds.length === 0 ? (
        <div className="rounded-2xl border-2 border-dashed border-slate-300 bg-white px-6 py-16 text-center">
          <Megaphone className="mx-auto h-10 w-10 text-slate-400" />
          <h2 className="mt-3 font-display text-lg font-bold text-navy-950">
            No Advertisements Created Yet
          </h2>
          <p className="mt-1 text-sm text-slate-500">
            Create an image or video popup to promote seasonal offers or showroom announcements.
          </p>
          <button
            type="button"
            onClick={() => {
              setEditingAd(null);
              setEditorOpen(true);
            }}
            className="mt-5 inline-flex items-center gap-2 rounded-lg bg-navy-900 px-5 py-2.5 text-xs font-semibold text-white hover:bg-navy-800"
          >
            <Plus className="h-4 w-4" />
            Create First Advertisement
          </button>
        </div>
      ) : (
        <div className="grid gap-4 md:grid-cols-2">
          {sortedAds.map((ad) => {
            const isCurrentLive = Boolean(ad.isActive);
            return (
              <div
                key={ad.id}
                className={`flex flex-col justify-between rounded-xl border bg-white p-5 ${
                  isCurrentLive
                    ? 'border-emerald-400 ring-2 ring-emerald-500/15'
                    : 'border-slate-200'
                }`}
              >
                <div className="flex gap-4">
                  <div className="h-24 w-28 shrink-0 overflow-hidden rounded-lg bg-slate-100">
                    {ad.videoRef ? (
                      <MediaRenderer
                        src={ad.videoRef}
                        type="video"
                        controls={false}
                        muted
                        className="h-full w-full object-cover"
                      />
                    ) : ad.imageRef ? (
                      <MediaRenderer
                        src={ad.imageRef}
                        alt={ad.name}
                        className="h-full w-full object-cover"
                      />
                    ) : (
                      <div className="flex h-full items-center justify-center text-xs text-slate-400">
                        Text Only
                      </div>
                    )}
                  </div>

                  <div className="min-w-0 flex-1">
                    <div className="flex flex-wrap items-center gap-2">
                      <span
                        className={`rounded-full px-2 py-0.5 text-[10px] font-bold uppercase ${
                          ad.isActive
                            ? 'bg-emerald-50 text-emerald-700'
                            : 'bg-slate-100 text-slate-500'
                        }`}
                      >
                        {ad.isActive ? 'Active' : 'Inactive'}
                      </span>
                      {isCurrentLive && (
                        <span className="inline-flex items-center gap-1 rounded-full bg-emerald-600 px-2 py-0.5 text-[10px] font-bold text-white">
                          <CheckCircle2 className="h-3 w-3" />
                          Live on Homepage
                        </span>
                      )}
                      <span className="text-[11px] font-medium text-slate-400">
                        Priority #{ad.priority || 1}
                      </span>
                    </div>

                    <h3 className="mt-1.5 truncate font-display text-base font-bold text-navy-950">
                      {ad.name}
                    </h3>
                    {ad.title && (
                      <p className="truncate text-xs font-medium text-slate-700">
                        {ad.title}
                      </p>
                    )}
                    <p className="mt-1 text-[11px] text-slate-500">
                      Frequency: {ad.frequency || 'every_visit'}
                      {ad.displayDuration > 0 ? ` • Auto-close: ${ad.displayDuration}s` : ''}
                    </p>
                  </div>
                </div>

                <div className="mt-4 flex flex-wrap items-center justify-between gap-2 border-t border-slate-100 pt-3">
                  <div className="flex items-center gap-1">
                    <button
                      type="button"
                      onClick={() => handlePriorityStep(ad, -1)}
                      title="Increase priority"
                      className="rounded border border-slate-200 p-1.5 text-slate-600 hover:bg-slate-50"
                    >
                      <ArrowUp className="h-3.5 w-3.5" />
                    </button>
                    <button
                      type="button"
                      onClick={() => handlePriorityStep(ad, 1)}
                      title="Decrease priority"
                      className="rounded border border-slate-200 p-1.5 text-slate-600 hover:bg-slate-50"
                    >
                      <ArrowDown className="h-3.5 w-3.5" />
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        selectSingleActiveAd(ad.id);
                        showToast(`Set "${ad.name}" as the only active popup`);
                      }}
                      title="Make only this ad active and pause others"
                      className="ml-1 rounded-lg border border-slate-200 px-2.5 py-1.5 text-[11px] font-semibold text-navy-950 hover:bg-slate-50"
                    >
                      Solo Active
                    </button>
                  </div>

                  <div className="flex items-center gap-1.5">
                    <button
                      type="button"
                      onClick={() => setPreviewAd(ad)}
                      className="inline-flex items-center gap-1 rounded-lg border border-slate-200 px-2.5 py-1.5 text-xs font-semibold text-slate-700 hover:bg-slate-50"
                    >
                      <Eye className="h-3.5 w-3.5" />
                      Preview
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        toggleAdActive(ad.id);
                        showToast(
                          ad.isActive
                            ? `Disabled "${ad.name}"`
                            : `Enabled "${ad.name}"`,
                          'info'
                        );
                      }}
                      title={ad.isActive ? 'Disable' : 'Enable'}
                      className={`rounded-lg border p-1.5 ${
                        ad.isActive
                          ? 'border-emerald-200 bg-emerald-50 text-emerald-700'
                          : 'border-slate-200 text-slate-400'
                      }`}
                    >
                      <Power className="h-4 w-4" />
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        setEditingAd(ad);
                        setEditorOpen(true);
                      }}
                      aria-label={`Edit ${ad.name}`}
                      className="rounded-lg border border-slate-200 p-1.5 text-slate-600 hover:bg-slate-50"
                    >
                      <Edit3 className="h-4 w-4" />
                    </button>
                    <button
                      type="button"
                      onClick={() => setDeleteTarget(ad)}
                      aria-label={`Delete ${ad.name}`}
                      className="rounded-lg border border-slate-200 p-1.5 text-crimson-600 hover:bg-crimson-50"
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}

      {editorOpen && (
        <AdEditorModal
          ad={editingAd}
          onClose={() => {
            setEditorOpen(false);
            setEditingAd(null);
          }}
          onSave={handleSave}
        />
      )}

      {/* Standalone Preview Modal */}
      {previewAd && (
        <div
          role="dialog"
          aria-modal="true"
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/75 p-4 backdrop-blur-xs"
          onClick={() => setPreviewAd(null)}
        >
          <div className="w-full max-w-lg" onClick={(e) => e.stopPropagation()}>
            <AdPopupContent
              ad={previewAd}
              isPreview
              onClose={() => setPreviewAd(null)}
              onSee={() => setPreviewAd(null)}
            />
          </div>
        </div>
      )}

      <ConfirmDialog
        open={Boolean(deleteTarget)}
        title="Delete Advertisement"
        message={`Are you sure you want to delete "${deleteTarget?.name}"?`}
        confirmLabel="Delete Advertisement"
        onConfirm={() => {
          deleteAd(deleteTarget.id);
          showToast(`Deleted "${deleteTarget.name}"`, 'info');
          setDeleteTarget(null);
        }}
        onCancel={() => setDeleteTarget(null)}
      />
    </div>
  );
}

