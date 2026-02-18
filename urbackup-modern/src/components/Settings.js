import React, { useState } from 'react';
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from '@/components/ui/tooltip';
import { Button } from '@/components/ui/button';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';

const Settings = () => {
  const [activeTab, setActiveTab] = useState('performance');

  const renderContent = () => {
    switch (activeTab) {
      case 'general':
        return (
          <Card>
            <CardHeader>
              <CardTitle>General Settings</CardTitle>
              <CardDescription>
                Configure general application settings.
              </CardDescription>
            </CardHeader>
            <CardContent className="grid gap-4">
              <div className="flex flex-col space-y-1.5">
                <Label htmlFor="server-url">Server URL</Label>
                <Input id="server-url" defaultValue="http://localhost:55414" />
              </div>
            </CardContent>
          </Card>
        );
      case 'backup':
        return (
          <Card>
            <CardHeader>
              <CardTitle>Backup Job Configuration</CardTitle>
              <CardDescription>
                Manage global backup job settings and schedules.
              </CardDescription>
            </CardHeader>
            <CardContent>
              <p>Placeholder for Backup Job settings.</p>
            </CardContent>
          </Card>
        );
      case 'clients':
        return (
          <Card>
            <CardHeader>
              <CardTitle>Client Management</CardTitle>
              <CardDescription>
                Configure default settings for clients.
              </CardDescription>
            </CardHeader>
            <CardContent>
              <p>Placeholder for Client settings.</p>
            </CardContent>
          </Card>
        );
      case 'performance':
        return (
          <Card>
            <CardHeader>
              <CardTitle>Performance Optimization</CardTitle>
              <CardDescription>
                These settings help balance backup speed with system resource
                usage. Adjusting them correctly can prevent your server from
                being overloaded during backup operations.
              </CardDescription>
            </CardHeader>
            <CardContent className="grid gap-4">
              <div className="flex flex-col space-y-1.5">
                <Label htmlFor="max-concurrent-backups">
                  Max concurrent backups
                </Label>
                <Tooltip>
                  <TooltipTrigger asChild>
                    <Input
                      id="max-concurrent-backups"
                      type="number"
                      defaultValue="2"
                      className="w-24"
                    />
                  </TooltipTrigger>
                  <TooltipContent>
                    <p>
                      For servers with limited resources (e.g., 2 CPU, 4GB RAM),
                      keeping this at 1-2 prevents overload. Powerful servers
                      can increase this for faster overall completion. Consider
                      your available CPU & RAM.
                    </p>
                  </TooltipContent>
                </Tooltip>
              </div>
              <div className="flex flex-col space-y-1.5">
                <Label htmlFor="compression">Compression Algorithm</Label>
                <Tooltip>
                  <TooltipTrigger asChild>
                    <Select defaultValue="lzo">
                      <SelectTrigger className="w-fit">
                        <SelectValue placeholder="Select compression" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="lzo">LZO</SelectItem>
                        <SelectItem value="zstd">ZSTD</SelectItem>
                        <SelectItem value="none">None</SelectItem>
                      </SelectContent>
                    </Select>
                  </TooltipTrigger>
                  <TooltipContent>
                    <p>
                      LZO (Default): Good balance of speed & compression. ZSTD:
                      Higher compression, but more CPU intensive. Use on
                      powerful servers. None: Fastest backup (no CPU usage for
                      compression), but larger backup files. Useful if disk
                      space isn't an issue & CPU is bottleneck.
                    </p>
                  </TooltipContent>
                </Tooltip>
              </div>
              <div className="flex flex-col space-y-1.5">
                <Label htmlFor="max-backup-speed">
                  Max backup speed (Mbps)
                </Label>
                <Tooltip>
                  <TooltipTrigger asChild>
                    <Input
                      id="max-backup-speed"
                      type="number"
                      defaultValue="100"
                      className="w-24"
                    />
                  </TooltipTrigger>
                  <TooltipContent>
                    <p>
                      Throttles network and disk I/O. If other services are
                      affected during backups, reduce this value. Experiment to
                      find the optimal setting that doesn't impact critical
                      services.
                    </p>
                  </TooltipContent>
                </Tooltip>
              </div>
            </CardContent>
          </Card>
        );
      case 'storage':
        return (
          <Card>
            <CardHeader>
              <CardTitle>Storage Management</CardTitle>
              <CardDescription>
                Configure backup storage paths and retention policies.
              </CardDescription>
            </CardHeader>
            <CardContent>
              <p>Placeholder for Storage settings.</p>
            </CardContent>
          </Card>
        );
      case 'notifications':
        return (
          <Card>
            <CardHeader>
              <CardTitle>Notifications & Reporting</CardTitle>
              <CardDescription>
                Set up email notifications and reporting options.
              </CardDescription>
            </CardHeader>
            <CardContent>
              <p>Placeholder for Notifications & Reporting settings.</p>
            </CardContent>
          </Card>
        );
      case 'advanced':
        return (
          <Card>
            <CardHeader>
              <CardTitle>Advanced Settings</CardTitle>
              <CardDescription>
                Expert-level configurations. Only change if you know what you
                are doing.
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="flex items-center space-x-2">
                <Input
                  type="checkbox"
                  id="auto-update"
                  defaultChecked
                  className="h-4 w-4"
                />
                <Label htmlFor="auto-update">Automatic client updates</Label>
                <Tooltip>
                  <TooltipTrigger asChild>
                    <span className="text-gray-400">(?)</span>
                  </TooltipTrigger>
                  <TooltipContent>
                    <p>
                      When enabled, the UrBackup server will automatically
                      update the clients to the latest version. This is
                      recommended to ensure you have the latest features and bug
                      fixes.
                    </p>
                  </TooltipContent>
                </Tooltip>
              </div>
            </CardContent>
          </Card>
        );
      default:
        return null;
    }
  };

  return (
    <TooltipProvider>
      <div className="container mx-auto p-4">
        <h2 className="text-3xl font-bold mb-6">Settings</h2>

        <div className="flex space-x-1 rounded-md bg-muted p-1 w-fit mb-6">
          <Button
            variant={activeTab === 'general' ? 'secondary' : 'ghost'}
            onClick={() => setActiveTab('general')}
            className="px-4 py-2"
          >
            General
          </Button>
          <Button
            variant={activeTab === 'backup' ? 'secondary' : 'ghost'}
            onClick={() => setActiveTab('backup')}
            className="px-4 py-2"
          >
            Backup Jobs
          </Button>
          <Button
            variant={activeTab === 'clients' ? 'secondary' : 'ghost'}
            onClick={() => setActiveTab('clients')}
            className="px-4 py-2"
          >
            Clients
          </Button>
          <Button
            variant={activeTab === 'performance' ? 'secondary' : 'ghost'}
            onClick={() => setActiveTab('performance')}
            className="px-4 py-2"
          >
            Performance
          </Button>
          <Button
            variant={activeTab === 'storage' ? 'secondary' : 'ghost'}
            onClick={() => setActiveTab('storage')}
            className="px-4 py-2"
          >
            Storage
          </Button>
          <Button
            variant={activeTab === 'notifications' ? 'secondary' : 'ghost'}
            onClick={() => setActiveTab('notifications')}
            className="px-4 py-2"
          >
            Notifications
          </Button>
          <Button
            variant={activeTab === 'advanced' ? 'secondary' : 'ghost'}
            onClick={() => setActiveTab('advanced')}
            className="px-4 py-2"
          >
            Advanced
          </Button>
        </div>

        {renderContent()}
      </div>
    </TooltipProvider>
  );
};

export default Settings;
