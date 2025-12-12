import React from 'react';
import { ViewProps } from '../types';
import { Header, SectionTitle, ListItem, Toggle, CopyIcon, NextIcon } from './Shared';

export const SettingsView: React.FC<ViewProps> = ({ onNavigate }) => {
  return (
    <div className="flex flex-col h-full bg-gray-50/50">
      <Header title="Settings" showBack={true} />

      <div className="flex-1 overflow-y-auto no-scrollbar">
        {/* Account Section */}
        <SectionTitle title="Account" />
        <div className="bg-white">
          <ListItem
            label="Change Password"
            subLabel="If you have already set a password, click here to change the password"
          />
          <ListItem
            label="Passkeys"
            subLabel="Create or manage your passkeys for a more secure and seamless login"
          />
        </div>

        {/* Preferences Section */}
        <SectionTitle title="Preferences" />
        <div className="bg-white">
          <ListItem
            label="Receive E-receipts"
            subLabel="m**********@lalamove.com"
            rightElement={<Toggle active={false} />}
            onClick={() => {}} // No-op for demo
          />
          <ListItem
            label="Proof of Delivery"
            subLabel="Receive signature or photo proof of delivery"
            rightElement={<Toggle active={true} />}
            onClick={() => {}} // No-op for demo
          />
          <ListItem
            label="Language"
            subLabel="English"
            rightElement={<NextIcon />}
          />
          <ListItem
            label="Notifications"
          />
        </div>

        {/* About Section */}
        <SectionTitle title="About" />
        <div className="bg-white">
          {/* CRITICAL: This is the navigation trigger */}
          <ListItem
            label="Privacy"
            onClick={() => onNavigate('privacy')}
          />
          <ListItem label="Standard Rates" />
          <ListItem
            label="About Lalamove"
            rightElement={<span className="text-gray-400 text-sm mr-2 flex items-center">v 114.8.0 <NextIcon /></span>}
          />
           <ListItem
            label="Firebase Token"
            rightElement={<CopyIcon />}
          />
        </div>

        {/* Footer Area */}
        <div className="p-4 mt-4 mb-8">
            <button className="w-full bg-white text-[#ff6600] font-bold py-3.5 rounded-none shadow-sm text-base active:bg-orange-50 transition-colors">
                Sign Out
            </button>
        </div>
      </div>
    </div>
  );
};
