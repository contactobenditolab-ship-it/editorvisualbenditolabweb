import { useState, useEffect } from 'react';
import { Sidebar } from './components/Sidebar';
import { TopHeader } from './components/TopHeader';
import { WorkspaceToolbar } from './components/WorkspaceToolbar';
import { LeftPanel } from './components/LeftPanel';
import { CanvasStage } from './components/CanvasStage';
import { RightInspector } from './components/RightInspector';
import { PreflightModal } from './components/PreflightModal';
import { SpotlightModal } from './components/SpotlightModal';
import { MediaLibraryScreen } from './components/screens/MediaLibraryScreen';
import { ProductsScreen } from './components/screens/ProductsScreen';
import { NewsletterScreen } from './components/screens/NewsletterScreen';
import { ConfigScreen } from './components/screens/ConfigScreen';
import { PreviewOverlay } from './components/screens/PreviewOverlay';
import {
  ActiveScreen,
  ViewportMode,
  EditableHeroContent,
  HistoryEntry,
} from './types';
import {
  INITIAL_HERO_CONTENT,
  INITIAL_HISTORY,
  INITIAL_PREFLIGHT,
} from './data/mockData';

export default function App() {
  const [activeScreen, setActiveScreen] = useState<ActiveScreen>('contacto');
  const [viewportMode, setViewportMode] = useState<ViewportMode>('1440px');
  const [heroContent, setHeroContent] = useState<EditableHeroContent>(INITIAL_HERO_CONTENT);
  const [history, setHistory] = useState<HistoryEntry[]>(INITIAL_HISTORY);
  const [selectedElementId, setSelectedElementId] = useState<string>('title');
  const [isPreflightOpen, setIsPreflightOpen] = useState<boolean>(true);
  const [isSpotlightOpen, setIsSpotlightOpen] = useState<boolean>(false);
  const [isPreviewOpen, setIsPreviewOpen] = useState<boolean>(false);
  const [publishSuccessMessage, setPublishSuccessMessage] = useState<string | null>(null);

  // Global Keyboard Shortcuts (⌘K for Spotlight, ⌘Z for undo)
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setIsSpotlightOpen((prev) => !prev);
      }
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'z') {
        e.preventDefault();
        handleUndo();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  const handleUpdateHeroContent = (updated: Partial<EditableHeroContent>) => {
    setHeroContent((prev) => {
      const next = { ...prev, ...updated };
      // Register history entry
      const newEntry: HistoryEntry = {
        id: `hist-${Date.now()}`,
        title: updated.boxModel ? 'Padding y espaciado ajustado' : 'Propiedad modificada',
        timestamp: 'Justo ahora',
        author: 'Usuario actual',
        isCurrent: true,
      };
      setHistory((prevH) => [
        newEntry,
        ...prevH.map((item) => ({ ...item, isCurrent: false })),
      ]);
      return next;
    });
  };

  const handleRevertHistory = (id: string) => {
    const item = history.find((h) => h.id === id);
    if (!item) return;
    setPublishSuccessMessage(`Revertido a: "${item.title}"`);
    setTimeout(() => setPublishSuccessMessage(null), 3000);
  };

  const handleUndo = () => {
    if (history.length > 1) {
      const current = history[0];
      setHistory((prev) => prev.slice(1));
      setPublishSuccessMessage(`Deshecho: "${current.title}"`);
      setTimeout(() => setPublishSuccessMessage(null), 2500);
    }
  };

  const handleRedo = () => {
    setPublishSuccessMessage('Todo sincronizado con el último punto de control');
    setTimeout(() => setPublishSuccessMessage(null), 2000);
  };

  const handlePublish = () => {
    setPublishSuccessMessage('🚀 ¡Publicación en Producción Master completada con éxito en Cloud CDN!');
    setIsPreflightOpen(false);
    setTimeout(() => setPublishSuccessMessage(null), 4000);
  };

  return (
    <div className="min-h-screen bg-[#0e131f] text-[#dee2f3] font-body selection:bg-[#3694ef] selection:text-white">
      {/* Toast Notification */}
      {publishSuccessMessage && (
        <div className="fixed top-16 right-8 z-50 bg-[#1a2234] border border-[#10B981] text-[#dee2f3] text-[13px] px-4 py-3 rounded-xl shadow-2xl flex items-center gap-3 animate-in fade-in slide-in-from-top-4">
          <span className="material-symbols-outlined text-[20px] text-[#10B981]">
            verified
          </span>
          <span className="font-medium">{publishSuccessMessage}</span>
        </div>
      )}

      {/* Fixed Left Sidebar */}
      <Sidebar
        activeScreen={activeScreen}
        onSelectScreen={(screen) => {
          setActiveScreen(screen);
          // If navigating to newsletter, keep user in that screen
        }}
      />

      {/* Fixed Top Header */}
      <TopHeader
        viewportMode={viewportMode}
        onSetViewport={setViewportMode}
        isPreviewMode={isPreviewOpen}
        onTogglePreview={() => setIsPreviewOpen(!isPreviewOpen)}
        onPublish={handlePublish}
      />

      {/* Main Workspace Area (Offset by Sidebar and Header) */}
      <div className="pl-72 pt-14 min-h-screen flex flex-col">
        <main className="p-4 sm:p-6 flex-1 flex flex-col">
          {/* Top Workspace Action Toolbar */}
          <WorkspaceToolbar
            activeScreen={activeScreen}
            onSelectScreen={setActiveScreen}
            viewportMode={viewportMode}
            onSetViewport={setViewportMode}
            historyCount={history.length}
            onUndo={handleUndo}
            onRedo={handleRedo}
            onToggleHistory={() => {
              // Switch to layers/history tab if in studio editor
              setSelectedElementId('title');
            }}
            onOpenSpotlight={() => setIsSpotlightOpen(true)}
            onOpenPreflight={() => setIsPreflightOpen((prev) => !prev)}
            onPublish={handlePublish}
            onTogglePreview={() => setIsPreviewOpen(true)}
            isPreviewMode={isPreviewOpen}
          />

          {/* SCREEN ROUTING */}
          {activeScreen === 'contacto' || activeScreen === 'inicio' || activeScreen === 'bendito-lab' || activeScreen === 'dilo-bonito' || activeScreen === 'colaboradores' ? (
            /* STUDIO 3-PANE WORKSPACE (Flagsheet screen matching image exactly) */
            <div className="grid grid-cols-12 gap-4 items-start w-full relative flex-1">
              {/* Left Docked Panel (3 cols) */}
              <div className="col-span-12 lg:col-span-3">
                <LeftPanel
                  history={history}
                  onRevertHistory={handleRevertHistory}
                  selectedElementId={selectedElementId}
                  onSelectElement={setSelectedElementId}
                />
              </div>

              {/* Center Artboard Stage (6 cols) */}
              <div className="col-span-12 lg:col-span-6">
                <CanvasStage
                  viewportMode={viewportMode}
                  heroContent={heroContent}
                  onUpdateHeroContent={handleUpdateHeroContent}
                  selectedElementId={selectedElementId}
                  onSelectElement={setSelectedElementId}
                  onDuplicateElement={() => {
                    handleUpdateHeroContent({
                      titlePart1: 'Copia: ' + heroContent.titlePart1,
                    });
                  }}
                  onCopyElement={() => {
                    navigator.clipboard?.writeText(
                      `${heroContent.titlePart1} ${heroContent.highlightText} ${heroContent.titlePart2}`
                    );
                  }}
                  onDeleteElement={() => {
                    handleUpdateHeroContent({
                      subtitle: '',
                    });
                  }}
                />
              </div>

              {/* Right Docked Inspector (3 cols) */}
              <div className="col-span-12 lg:col-span-3">
                <RightInspector
                  heroContent={heroContent}
                  onUpdateHeroContent={handleUpdateHeroContent}
                  selectedElementId={selectedElementId}
                />
              </div>
            </div>
          ) : activeScreen === 'biblioteca' ? (
            /* Multimedia Storage Screen */
            <div className="p-2">
              <MediaLibraryScreen />
            </div>
          ) : activeScreen === 'productos' ? (
            /* Products & Merch Screen */
            <div className="p-2">
              <ProductsScreen />
            </div>
          ) : activeScreen.startsWith('newsletter') ? (
            /* Newsletter Campaign Screen */
            <div className="p-2">
              <NewsletterScreen
                campaignName={
                  activeScreen === 'newsletter-empresas'
                    ? 'Empresas'
                    : activeScreen === 'newsletter-eventos'
                    ? 'Eventos'
                    : activeScreen === 'newsletter-club-bendito'
                    ? 'Club Bendito'
                    : 'Campaña Verano'
                }
              />
            </div>
          ) : activeScreen === 'configuracion' ? (
            /* Settings & Configuration Screen */
            <div className="p-2">
              <ConfigScreen />
            </div>
          ) : null}
        </main>
      </div>

      {/* Floating Pre-Flight Validation Modal (as shown in bottom-right corner) */}
      <PreflightModal
        isOpen={isPreflightOpen}
        onClose={() => setIsPreflightOpen(false)}
        onPublish={handlePublish}
        items={INITIAL_PREFLIGHT}
      />

      {/* Command Spotlight ⌘K Modal */}
      <SpotlightModal
        isOpen={isSpotlightOpen}
        onClose={() => setIsSpotlightOpen(false)}
        onSelectScreen={(scr) => {
          setActiveScreen(scr);
          setIsSpotlightOpen(false);
        }}
        onSelectElement={(id) => {
          setSelectedElementId(id);
          setIsSpotlightOpen(false);
        }}
      />

      {/* Fullscreen Live Website Preview Mode */}
      {isPreviewOpen && (
        <PreviewOverlay
          heroContent={heroContent}
          onClose={() => setIsPreviewOpen(false)}
          onPublish={handlePublish}
        />
      )}
    </div>
  );
}
