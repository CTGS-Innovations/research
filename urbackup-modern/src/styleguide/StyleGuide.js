import React from 'react';
import { Button } from '@/components/ui/button';
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from '@/components/ui/tooltip';
import { Label } from '@radix-ui/react-label';

const StyleGuide = () => {
  return (
    <div className="container mx-auto p-8">
      <h1 className="text-4xl font-bold mb-8">UrBackup Modern Style Guide</h1>

      {/* Buttons */}
      <section className="mb-12">
        <h2 className="text-3xl font-semibold mb-4">Buttons</h2>
        <div className="flex flex-wrap gap-4 items-center">
          <Button>Default Button</Button>
          <Button variant="secondary">Secondary Button</Button>
          <Button variant="destructive">Destructive Button</Button>
          <Button variant="outline">Outline Button</Button>
          <Button variant="ghost">Ghost Button</Button>
          <Button variant="link">Link Button</Button>
          <Button disabled>Disabled Button</Button>
        </div>
      </section>

      {/* Cards */}
      <section className="mb-12">
        <h2 className="text-3xl font-semibold mb-4">Cards</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          <Card className="w-[350px]">
            <CardHeader>
              <CardTitle>Card Title</CardTitle>
              <CardDescription>Card description goes here.</CardDescription>
            </CardHeader>
            <CardContent>
              <p>
                Card content. This is a basic card for displaying information.
              </p>
            </CardContent>
            <CardFooter>
              <Button>Action</Button>
            </CardFooter>
          </Card>

          <Card className="w-[350px]">
            <CardHeader>
              <CardTitle>Another Card</CardTitle>
            </CardHeader>
            <CardContent>
              <p>More content in a different card layout.</p>
              <Input type="text" placeholder="Enter text" className="mt-4" />
            </CardContent>
            <CardFooter className="flex justify-between">
              <Button variant="outline">Cancel</Button>
              <Button>Save</Button>
            </CardFooter>
          </Card>
        </div>
      </section>

      {/* Inputs */}
      <section className="mb-12">
        <h2 className="text-3xl font-semibold mb-4">Inputs</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-lg">
          <div>
            <Label htmlFor="email" className="mb-2 block">
              Email
            </Label>
            <Input type="email" id="email" placeholder="Email" />
          </div>
          <div>
            <Label htmlFor="password" className="mb-2 block">
              Password
            </Label>
            <Input type="password" id="password" placeholder="Password" />
          </div>
          <div>
            <Label htmlFor="disabled-input" className="mb-2 block">
              Disabled Input
            </Label>
            <Input
              type="text"
              id="disabled-input"
              placeholder="Disabled"
              disabled
            />
          </div>
        </div>
      </section>

      {/* Tooltips */}
      <section className="mb-12">
        <h2 className="text-3xl font-semibold mb-4">Tooltips</h2>
        <div className="flex gap-4">
          <TooltipProvider>
            <Tooltip>
              <TooltipTrigger asChild>
                <Button variant="outline">Hover for info</Button>
              </TooltipTrigger>
              <TooltipContent>
                <p>This is a helpful tooltip message.</p>
              </TooltipContent>
            </Tooltip>
          </TooltipProvider>
        </div>
      </section>
    </div>
  );
};

export default StyleGuide;
