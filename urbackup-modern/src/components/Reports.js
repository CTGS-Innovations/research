import React from 'react';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Button } from '@/components/ui/button';

const Reports = () => {
  return (
    <div className="container mx-auto p-4">
      <h2 className="text-3xl font-bold mb-6">Reports & Statistics</h2>
      <div className="flex justify-end space-x-2 mb-4">
        <Button variant="outline">Download XLS</Button>
        <Button variant="outline">Download CSV</Button>
        <Button>Download PDF</Button>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        <Card>
          <CardHeader>
            <CardTitle>Storage Usage</CardTitle>
            <CardDescription>
              Current and historical storage consumption.
            </CardDescription>
          </CardHeader>
          <CardContent>
            {/* Placeholder for chart */}
            <div className="h-48 bg-gray-100 rounded-md flex items-center justify-center text-gray-400">
              Chart Placeholder
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Backup Success Rate</CardTitle>
            <CardDescription>
              Percentage of successful backups over time.
            </CardDescription>
          </CardHeader>
          <CardContent>
            {/* Placeholder for chart */}
            <div className="h-48 bg-gray-100 rounded-md flex items-center justify-center text-gray-400">
              Chart Placeholder
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Backup Duration</CardTitle>
            <CardDescription>
              Average time taken for backup jobs.
            </CardDescription>
          </CardHeader>
          <CardContent>
            {/* Placeholder for chart */}
            <div className="h-48 bg-gray-100 rounded-md flex items-center justify-center text-gray-400">
              Chart Placeholder
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default Reports;
