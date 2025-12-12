import React from 'react';
import { ViewProps } from '../types';
import { Header, ListItem, AdChoicesIcon } from './Shared';

export const PrivacyView: React.FC<ViewProps> = ({ onNavigate }) => {
  return (
    <div className="flex flex-col h-full bg-gray-100">
      <Header title="Privacy" onBack={() => onNavigate('settings')} showBack={true} />

      <div className="flex-1 overflow-y-auto no-scrollbar pb-8">
        {/* Top Group */}
        <div className="bg-white mt-4 border-t border-b border-gray-200">
          <ListItem label="Terms and Conditions" />
          <ListItem label="Privacy Notice" />
          
          <ListItem 
            label="Your Privacy Choices"
            icon={<AdChoicesIcon />}
            subLabel="Manage your personal information sharing and sales"
          />

          <ListItem 
            label="Cookies Preferences"
            subLabel="Manage your data preferences collected on the app"
          />
        </div>

        {/* Inquiry Group */}
        <div className="bg-white mt-4 border-t border-b border-gray-200">
           <ListItem 
            label="Submit a privacy inquiry" 
            subLabel="Exercise your privacy rights or contact DPO"
            onClick={() => onNavigate('inquiry')}
          />
        </div>

        {/* Delete Account - Separated Group */}
        <div className="bg-white mt-4 border-t border-b border-gray-200">
           <ListItem 
            label="Delete Account" 
            labelClassName="text-[#ff4d4f]" // Red color for delete
            onClick={() => alert("Delete Account Flow")}
          />
        </div>
      </div>
    </div>
  );
};