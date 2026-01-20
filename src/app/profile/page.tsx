import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { currentUser } from '@/lib/data';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { Briefcase, GraduationCap, Mail, Plus } from 'lucide-react';
import Image from 'next/image';

export default function ProfilePage() {
    const userProfileImage = PlaceHolderImages.find(p => p.id === 'user-1');
    const companyLogos = {
        'company-1': PlaceHolderImages.find(p => p.id === 'company-1'),
        'company-2': PlaceHolderImages.find(p => p.id === 'company-2'),
    };

  return (
    <div className="container mx-auto max-w-5xl px-4 py-8">
      <div className="space-y-8">
        <Card className="overflow-hidden">
            <div className="h-32 bg-muted md:h-48" style={{backgroundImage: `url('https://picsum.photos/seed/bg/1200/200')`, backgroundSize: 'cover', backgroundPosition: 'center' }} data-ai-hint="abstract background"></div>
            <CardContent className="p-4 sm:p-6">
                <div className="relative">
                    <div className='-mt-16 sm:-mt-24 w-32 h-32 sm:w-40 sm:h-40'>
                        <Avatar className="h-full w-full border-4 border-background">
                            <AvatarImage src={userProfileImage?.imageUrl} alt={currentUser.name} />
                            <AvatarFallback>{currentUser.name.charAt(0)}</AvatarFallback>
                        </Avatar>
                    </div>
                </div>
                <div className="flex flex-col justify-between pt-4 sm:flex-row">
                    <div>
                        <h1 className="font-headline text-2xl font-bold">{currentUser.name}</h1>
                        <p className="text-md text-muted-foreground">{currentUser.headline}</p>
                        <p className="mt-1 text-sm text-muted-foreground">San Francisco, CA · <a href="#" className="font-semibold text-accent hover:underline">Contact info</a></p>
                        <p className="mt-1 text-sm font-semibold text-accent hover:underline">{currentUser.connections} connections</p>
                    </div>
                    <div className="mt-4 flex gap-2 sm:mt-0">
                        <Button><UserPlus className="mr-2 h-4 w-4" />Connect</Button>
                        <Button variant="outline"><Mail className="mr-2 h-4 w-4" />Message</Button>
                    </div>
                </div>
            </CardContent>
        </Card>
        
        <Card>
            <CardHeader>
                <CardTitle className="font-headline">About</CardTitle>
            </CardHeader>
            <CardContent>
                <p className="text-sm">{currentUser.about}</p>
            </CardContent>
        </Card>

        <Card>
            <CardHeader>
                <CardTitle className="font-headline">Experience</CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
            {currentUser.experience.map((exp, index) => {
                const logo = companyLogos[exp.companyId as keyof typeof companyLogos];
                return (
                    <div key={exp.id} className="flex gap-4">
                        <Image src={logo?.imageUrl || ''} alt={`${exp.company} logo`} width={48} height={48} data-ai-hint="company logo" className="h-12 w-12 rounded-sm" />
                        <div>
                            <h3 className="font-semibold">{exp.title}</h3>
                            <p className="text-sm">{exp.company}</p>
                            <p className="text-xs text-muted-foreground">{exp.duration}</p>
                            <p className="mt-2 text-sm">{exp.description}</p>
                        </div>
                    </div>
                )
            })}
            </CardContent>
        </Card>

        <Card>
            <CardHeader>
                <CardTitle className="font-headline">Education</CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
                {currentUser.education.map((edu) => (
                    <div key={edu.id} className="flex gap-4">
                        <div className="flex h-12 w-12 items-center justify-center rounded-sm bg-muted">
                            <GraduationCap className="h-6 w-6 text-muted-foreground" />
                        </div>
                        <div>
                            <h3 className="font-semibold">{edu.institution}</h3>
                            <p className="text-sm">{edu.degree}</p>
                            <p className="text-xs text-muted-foreground">{edu.duration}</p>
                        </div>
                    </div>
                ))}
            </CardContent>
        </Card>

        <Card>
            <CardHeader>
                <CardTitle className="font-headline">Skills</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
                {currentUser.skills.map((skill) => (
                    <div key={skill.id} className="flex items-center justify-between">
                        <div>
                            <h3 className="font-semibold">{skill.name}</h3>
                            <p className="text-sm text-muted-foreground">{skill.endorsements} endorsements</p>
                        </div>
                        <Button variant="outline"><Plus className="mr-2 h-4 w-4" />Endorse</Button>
                    </div>
                ))}
            </CardContent>
        </Card>
      </div>
    </div>
  );
}
