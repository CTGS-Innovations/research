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
import { Button } from '@/components/ui/button';
import { Label } from '@/components/ui/label';

const Backups = () => {
  const backups = [
    {
      client: 'Client A',
      date: '2024-10-26 10:00',
      type: 'File',
      size: '10 GB',
    },
    {
      client: 'Client A',
      date: '2024-10-25 10:00',
      type: 'File',
      size: '9.8 GB',
    },
    {
      client: 'Client B',
      date: '2024-10-26 12:00',
      type: 'Image',
      size: '50 GB',
    },
  ];

  return (
    <div className="container mx-auto p-4">
      <h2 className="text-3xl font-bold mb-6">Backups</h2>
      <Card>
        <CardHeader>
          <CardTitle>Backup History</CardTitle>
          <CardDescription>
            View and manage all your client backups.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center space-x-2">
              <Label htmlFor="client-select">Select Client:</Label>
              <Select defaultValue="Client A">
                <SelectTrigger id="client-select" className="w-[180px]">
                  <SelectValue placeholder="Select a client" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="Client A">Client A</SelectItem>
                  <SelectItem value="Client B">Client B</SelectItem>
                  <SelectItem value="Client C">Client C</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <Button>Initiate Backup</Button>
          </div>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Client</TableHead>
                <TableHead>Date</TableHead>
                <TableHead>Type</TableHead>
                <TableHead>Size</TableHead>
                <TableHead className="text-right">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {backups.map((backup, index) => (
                <TableRow key={index}>
                  <TableCell className="font-medium">{backup.client}</TableCell>
                  <TableCell>{backup.date}</TableCell>
                  <TableCell>{backup.type}</TableCell>
                  <TableCell>{backup.size}</TableCell>
                  <TableCell className="text-right">
                    <Button variant="ghost" size="sm">
                      Restore
                    </Button>
                    <Button variant="ghost" size="sm">
                      Download
                    </Button>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  );
};

export default Backups;
