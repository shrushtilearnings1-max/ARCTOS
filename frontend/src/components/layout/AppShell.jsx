import React, { useState } from 'react';
import { Outlet } from 'react-router-dom';
import { Sidebar } from './Sidebar';
import { Topbar } from './Topbar';
import { PolarBackdrop } from '../atmosphere/PolarBackdrop';
import { BlizzardBanner } from '../loads/BlizzardBanner';

export const AppShell = () => {
  const [collapsed, setCollapsed] = useState(false);

  return (
    <div className="relative min-h-screen flex flex-col bg-polar-50 dark:bg-polar-950 text-polar-900 dark:text-polar-100 transition-colors">
      {/* Cinematic Polar Atmosphere Backdrop */}
      <PolarBackdrop mode="full" />

      {/* Navigation Bars */}
      <Sidebar collapsed={collapsed} setCollapsed={setCollapsed} />
      <Topbar collapsed={collapsed} />

      {/* Main Content Viewport */}
      <main
        className={`relative z-10 flex-1 pt-20 pb-12 px-4 sm:px-8 transition-all duration-300 ${
          collapsed ? 'ml-18' : 'ml-64'
        }`}
      >
        <div className="max-w-7xl mx-auto w-full">
          {/* Active Blizzard Banner */}
          <BlizzardBanner />
          {/* Child Page Outlet */}
          <Outlet />
        </div>
      </main>
    </div>
  );
};
