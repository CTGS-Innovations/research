import React from 'react';
import { Link } from 'react-router-dom';
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Button } from '@/components/ui/button';

const Dashboard = () => {
  return (
    <div className="container mx-auto p-4">
      <h2 className="text-3xl font-bold mb-6">Dashboard</h2>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        <Card>
          <CardHeader>
            <CardTitle>System Health</CardTitle>
            <CardDescription>
              Overall status of your UrBackup server.
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-2">
            <p>
              Server Status:{' '}
              <span className="text-green-500 font-medium">Online</span>
            </p>
            <p>
              Last Backup:{' '}
              <span className="text-green-500 font-medium">
                Success, 2h ago
              </span>
            </p>
            <p>
              Storage Usage: <span className="font-medium">60% Used</span>
            </p>
          </CardContent>
          <CardFooter>
            <Link to="/activity">
              <Button variant="outline">View Details &rarr;</Button>
            </Link>
          </CardFooter>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Recent Activity</CardTitle>
            <CardDescription>Latest events and notifications.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-2">
            <ul className="list-disc pl-5">
              <li>Client A backup completed (5m ago)</li>
              <li>Client B backup failed (1h ago)</li>
              <li>Server update available</li>
            </ul>
          </CardContent>
          <CardFooter>
            <Link to="/activity">
              <Button variant="outline">View All &rarr;</Button>
            </Link>
          </CardFooter>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Client Overview</CardTitle>
            <CardDescription>Summary of connected clients.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-2">
            {/* Placeholder for chart */}
            <div className="h-32 bg-gray-100 rounded-md mb-2 flex items-center justify-center text-gray-400">
              Chart Placeholder
            </div>
            <p>
              Total Clients: <span className="font-medium">15</span>
            </p>
            <p>
              Issues: <span className="text-red-500 font-medium">2</span>
            </p>
          </CardContent>
          <CardFooter>
            <Link to="/clients">
              <Button variant="outline">Manage Clients &rarr;</Button>
            </Link>
          </CardFooter>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Backup Summary</CardTitle>
            <CardDescription>
              Overview of backup status and storage.
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-2">
            {/* Placeholder for chart */}
            <div className="h-32 bg-gray-100 rounded-md mb-2 flex items-center justify-center text-gray-400">
              Chart Placeholder
            </div>
            <p>
              Total Backups: <span className="font-medium">250</span>
            </p>
            <p>
              Avg. Size: <span className="font-medium">50GB</span>
            </p>
          </CardContent>
          <CardFooter>
            <Link to="/backups">
              <Button variant="outline">View Backups &rarr;</Button>
            </Link>
          </CardFooter>
        </Card>
      </div>
    </div>
  );
};

export default Dashboard;
