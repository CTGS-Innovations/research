import React from 'react';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';

const Activity = () => {
  const logs = [
    {
      level: 'Info',
      message: 'Client A backup completed successfully.',
      time: '2024-10-26 10:05',
    },
    {
      level: 'Error',
      message: 'Failed to connect to client B.',
      time: '2024-10-26 10:02',
    },
    {
      level: 'Warning',
      message: 'Storage space is running low.',
      time: '2024-10-26 10:01',
    },
    {
      level: 'Debug',
      message: 'Checking for new clients...',
      time: '2024-10-26 10:00',
    },
  ];

  return (
    <div className="container mx-auto p-4">
      <h2 className="text-3xl font-bold mb-6">Activity & Logs</h2>
      <Card>
        <CardHeader>
          <CardTitle>System Activity Log</CardTitle>
          <CardDescription>
            View all server and client activity.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="flex justify-between items-center mb-4">
            <div className="flex items-center space-x-2">
              <Label htmlFor="log-level-select">Log Level:</Label>
              <Select defaultValue="All">
                <SelectTrigger id="log-level-select" className="w-[180px]">
                  <SelectValue placeholder="Select level" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="All">All</SelectItem>
                  <SelectItem value="Error">Error</SelectItem>
                  <SelectItem value="Warning">Warning</SelectItem>
                  <SelectItem value="Info">Info</SelectItem>
                  <SelectItem value="Debug">Debug</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <Input
              type="text"
              placeholder="Search logs..."
              className="max-w-sm"
            />
          </div>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead className="w-[100px]">Level</TableHead>
                <TableHead>Message</TableHead>
                <TableHead className="text-right">Time</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {logs.map((log, index) => (
                <TableRow key={index}>
                  <TableCell>
                    <span
                      className={
                        log.level === 'Error'
                          ? 'text-destructive'
                          : log.level === 'Warning'
                            ? 'text-orange-500'
                            : 'text-muted-foreground'
                      }
                    >
                      {log.level}
                    </span>
                  </TableCell>
                  <TableCell>{log.message}</TableCell>
                  <TableCell className="text-right">{log.time}</TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  );
};

export default Activity;
