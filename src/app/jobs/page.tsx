'use client';
import { useState } from 'react';
import Image from 'next/image';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { jobs, Job } from '@/lib/data';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { Bookmark, Building, MapPin, Search } from 'lucide-react';
import { cn } from '@/lib/utils';
import { Separator } from '@/components/ui/separator';

export default function JobsPage() {
  const [selectedJob, setSelectedJob] = useState<Job | null>(jobs[0]);

  return (
    <div className="container mx-auto px-4 py-8">
      <Card className="mb-8">
        <CardContent className="p-4">
            <div className="flex flex-col gap-4 md:flex-row">
                <div className="relative flex-1">
                    <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                    <Input placeholder="Search by title, skill, or company" className="pl-10" />
                </div>
                <div className="relative flex-1">
                    <MapPin className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                    <Input placeholder="City, state, or zip code" className="pl-10" />
                </div>
                <Button className="w-full md:w-auto">Search</Button>
            </div>
        </CardContent>
      </Card>

      <div className="grid grid-cols-1 gap-8 md:grid-cols-12">
        <div className="col-span-1 md:col-span-4">
          <Card>
            <CardHeader>
                <CardTitle className="font-headline text-lg">Recommended for you</CardTitle>
            </CardHeader>
            <CardContent className='p-0'>
              <div className="flex h-[60vh] flex-col overflow-y-auto">
                {jobs.map((job, index) => (
                  <div key={job.id} >
                    <div
                      className={cn(
                        'cursor-pointer p-4 hover:bg-muted',
                        selectedJob?.id === job.id && 'bg-muted'
                      )}
                      onClick={() => setSelectedJob(job)}
                    >
                      <div className="flex items-start gap-4">
                        <Image
                            src={PlaceHolderImages.find(p => p.id === job.companyId)?.imageUrl || ''}
                            alt={`${job.company} logo`}
                            width={40}
                            height={40}
                            data-ai-hint="company logo"
                            className="rounded-sm"
                        />
                        <div>
                            <p className="font-semibold text-accent">{job.title}</p>
                            <p className="text-sm">{job.company}</p>
                            <p className="text-xs text-muted-foreground">{job.location}</p>
                            <p className="mt-2 text-xs text-muted-foreground">{job.postedAt}</p>
                        </div>
                      </div>
                    </div>
                    {index < jobs.length -1 && <Separator />}
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>

        <div className="col-span-1 md:col-span-8">
          {selectedJob && (
            <Card className="sticky top-24">
              <CardHeader>
                <div className='flex justify-between items-start'>
                    <div>
                        <CardTitle className="font-headline text-2xl">{selectedJob.title}</CardTitle>
                        <div className="mt-2 flex flex-wrap items-center gap-x-4 gap-y-2 text-sm text-muted-foreground">
                            <p>{selectedJob.company}</p>
                            <p>{selectedJob.location}</p>
                            <p>{selectedJob.type}</p>
                        </div>
                        <p className="mt-2 text-xs text-muted-foreground">{selectedJob.applicants} applicants</p>
                    </div>
                    <div className="flex gap-2">
                        <Button>Apply</Button>
                        <Button variant="outline"><Bookmark className='mr-2' />Save</Button>
                    </div>
                </div>
              </CardHeader>
              <CardContent>
                <h3 className="mb-4 font-headline text-lg font-semibold">Job description</h3>
                <p className="whitespace-pre-wrap text-sm">{selectedJob.description}</p>
              </CardContent>
            </Card>
          )}
        </div>
      </div>
    </div>
  );
}
