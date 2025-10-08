import React from 'react';
import { CoinIcon, GameIcon, GiftIcon, StarIcon, AdminIcon, UsersIcon, EditIcon, SpinnerIcon, CheckIcon, CloudUploadIcon, ErrorIcon } from './Icons.tsx';

type SaveStatus = 'idle' | 'unsaved' | 'saving' | 'saved' | 'error';

interface HeaderProps {
  coins: number;
  playerLevel: number;
  playerXp: number;
  xpToNextLevel: number;
  onOpenShop: () => void;
  onOpenGames: () => void;
  onOpenAdmin: () => void;
  onOpenCommunity: () => void;
  onGoToMain: () => void;
  username: string | null;
  onLogout: () => void;
  isAdmin: boolean;
  activeView: 'main' | 'game' | 'admin' | 'community';
  saveStatus: SaveStatus;
}

const SaveStatusIndicator: React.FC<{ status: SaveStatus }> = ({ status }) => {
    const statusMap = {
        unsaved: { icon: <CloudUploadIcon className="w-5 h-5 text-liver/80" />, text: 'Pendiente', color: 'bg-yellow-300/80' },
        saving: { icon: <SpinnerIcon className="w-5 h-5 animate-spin text-liver/80" />, text: 'Guardando...', color: 'bg-yellow-300/80' },
        saved: { icon: <CheckIcon className="w-5 h-5 text-green-800" />, text: 'Guardado', color: 'bg-green-300/80' },
        error: { icon: <ErrorIcon className="w-5 h-5 text-red-800" />, text: 'Error', color: 'bg-red-400/80' },
        idle: { icon: null, text: '', color: '' }
    };
    
    const currentStatus = statusMap[status];

    if (status === 'idle') {
        return null;
    }

    return (
        <div className={`flex items-center gap-2 px-3 py-1.5 rounded-full text-sm font-bold text-liver/90 transition-all duration-300 ${currentStatus.color}`}>
            {currentStatus.icon}
            <span className="hidden sm:inline">{currentStatus.text}</span>
        </div>
    );
}

const Header: React.FC<HeaderProps> = ({ 
    coins, playerLevel, playerXp, xpToNextLevel, 
    onOpenShop, onOpenGames, onOpenAdmin, onOpenCommunity, onGoToMain,
    username, onLogout, isAdmin, activeView, saveStatus
}) => {
  const xpPercentage = xpToNextLevel > 0 ? (playerXp / xpToNextLevel) * 100 : 0;
  const displayName = username || '';

  const isMainView = activeView === 'main';

  return (
    <header className="fixed top-0 left-0 right-0 bg-seasalt p-3 z-40 flex items-center justify-between text-liver font-bold border-b-4 border-liver shadow-md h-24">
      {/* Left side: Level and XP */}
      <div className="flex items-center gap-4">
        <div className="flex items-center justify-center gap-1 bg-seasalt w-16 h-16 rounded-full border-4 border-liver">
          <StarIcon className="w-8 h-8 text-yellow-400" />
          <span className="text-3xl font-black">{playerLevel}</span>
        </div>
        <div className="w-36 md:w-56 hidden sm:block">
          <div className="h-6 bg-wheat rounded-full overflow-hidden border-2 border-liver shadow-inner">
            <div
              className="h-full bg-gradient-to-r from-yellow-400 to-buff transition-all duration-500"
              style={{ width: `${xpPercentage}%` }}
            ></div>
          </div>
          <div className="text-sm text-center mt-1.5 font-semibold text-liver tracking-wider">{playerXp} / {xpToNextLevel} XP</div>
        </div>
      </div>
      
      {/* Right side: Actions, Coins, User */}
      <div className="flex items-center gap-3 sm:gap-4">
        <SaveStatusIndicator status={saveStatus} />
        <div className="flex items-center gap-3">
            {!isMainView && (
                 <button onClick={onGoToMain} className="action-button bg-wheat h-12" title="Mis Frases">
                    <EditIcon className="w-6 h-6" />
                    <span className="hidden md:inline">Mis Frases</span>
                </button>
            )}
            <button onClick={onOpenShop} className="action-button bg-buff h-12" title="Tienda">
                <GiftIcon className="w-6 h-6" />
                <span className="hidden md:inline">Tienda</span>
            </button>
            <button onClick={onOpenGames} className="action-button bg-uranian_blue h-12" title="Juegos">
                <GameIcon className="w-6 h-6" />
                <span className="hidden md:inline">Juegos</span>
            </button>
             <button onClick={onOpenCommunity} className="action-button bg-wheat h-12" title="Comunidad">
                <UsersIcon className="w-6 h-6" />
                <span className="hidden md:inline">Comunidad</span>
            </button>
            {isAdmin && (
                <button onClick={onOpenAdmin} className="action-button bg-buff h-12" title="Admin Panel">
                    <AdminIcon className="w-6 h-6" />
                    <span className="hidden md:inline">Admin</span>
                </button>
            )}
        </div>
        
        <div className="h-12 w-px bg-liver/20 mx-1 hidden lg:block"></div>

        <div className="flex items-center gap-4">
            <div className="flex items-center gap-2 bg-seasalt px-4 py-2 rounded-full h-14 border-4 border-liver">
                <CoinIcon className="w-8 h-8 text-yellow-500" />
                <span className="text-2xl font-black">{coins}</span>
            </div>
            <div className="flex items-center gap-2 bg-wheat pl-4 pr-1.5 py-1.5 rounded-full border-2 border-liver h-12">
                <span className="text-md font-bold hidden sm:inline">{displayName}</span>
                <button onClick={onLogout} className="btn-cartoon btn-cartoon-danger text-sm px-3 py-1 h-9">
                    Salir
                </button>
            </div>
        </div>
      </div>
    </header>
  );
};

export default Header;