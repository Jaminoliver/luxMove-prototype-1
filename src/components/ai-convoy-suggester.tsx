'use client';

import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { Bot, Loader2, Send, Sparkles, User } from 'lucide-react';

import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Switch } from '@/components/ui/switch';
import { Textarea } from '@/components/ui/textarea';
import { getConvoySuggestion } from '@/app/actions';
import type { SuggestConvoyConfigurationOutput } from '@/ai/flows/suggest-convoy-configuration';
import { Alert, AlertDescription, AlertTitle } from './ui/alert';

const formSchema = z.object({
  userProfile: z.object({
    vipStatus: z.boolean().default(false),
    pastEvents: z.string().min(1, 'Please list at least one past event.'),
    securityNeeds: z.string().min(1, 'Please describe your security needs.'),
  }),
  eventDetails: z.object({
    eventType: z.string().min(1, 'Please select an event type.'),
    locationSecurity: z.string().min(1, 'Please describe the location security.'),
  }),
});

type FormValues = z.infer<typeof formSchema>;

export function AiConvoySuggester() {
  const [suggestion, setSuggestion] = useState<SuggestConvoyConfigurationOutput | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const form = useForm<FormValues>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      userProfile: {
        vipStatus: false,
        pastEvents: '',
        securityNeeds: '',
      },
      eventDetails: {
        eventType: '',
        locationSecurity: '',
      },
    },
  });

  async function onSubmit(values: FormValues) {
    setIsLoading(true);
    setError(null);
    setSuggestion(null);

    const input = {
      ...values,
      userProfile: {
        ...values.userProfile,
        pastEvents: values.userProfile.pastEvents.split(',').map(s => s.trim()).filter(Boolean),
      },
    };

    const result = await getConvoySuggestion(input);

    if (result.success && result.data) {
      setSuggestion(result.data);
    } else {
      setError(result.error || 'An unknown error occurred.');
    }
    setIsLoading(false);
  }

  return (
    <section id="ai-suggester" className="py-16 md:py-24 bg-background">
      <div className="container">
        <div className="grid lg:grid-cols-2 gap-12 items-start">
          <div>
            <h2 className="font-headline text-3xl md:text-4xl font-bold mb-4">AI-Powered Convoy Planner</h2>
            <p className="text-muted-foreground text-lg mb-8">
              Not sure what you need? Let our intelligent planner craft the perfect security convoy for your event. Describe your needs, and we'll provide a tailored recommendation in seconds.
            </p>
            <Form {...form}>
              <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8">
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <User className="w-5 h-5 text-primary" />
                      Your Profile
                    </CardTitle>
                    <CardDescription>Tell us a bit about you to personalize the suggestion.</CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <FormField control={form.control} name="userProfile.vipStatus" render={({ field }) => (
                      <FormItem className="flex flex-row items-center justify-between rounded-lg border p-3 shadow-sm">
                        <div className="space-y-0.5">
                          <FormLabel>VIP Status</FormLabel>
                        </div>
                        <FormControl>
                          <Switch checked={field.value} onCheckedChange={field.onChange} />
                        </FormControl>
                      </FormItem>
                    )} />
                     <FormField control={form.control} name="userProfile.pastEvents" render={({ field }) => (
                      <FormItem>
                        <FormLabel>Past Events (comma-separated)</FormLabel>
                        <FormControl><Input placeholder="e.g., Red Carpet Gala, Business Summit" {...field} /></FormControl>
                        <FormMessage />
                      </FormItem>
                    )} />
                    <FormField control={form.control} name="userProfile.securityNeeds" render={({ field }) => (
                      <FormItem>
                        <FormLabel>Specific Security Needs</FormLabel>
                        <FormControl><Textarea placeholder="e.g., Low-profile, crowd control required" {...field} /></FormControl>
                        <FormMessage />
                      </FormItem>
                    )} />
                  </CardContent>
                </Card>
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                        <Sparkles className="w-5 h-5 text-primary" />
                        Event Details
                    </CardTitle>
                    <CardDescription>Describe the event for which you need the convoy.</CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <FormField control={form.control} name="eventDetails.eventType" render={({ field }) => (
                      <FormItem>
                        <FormLabel>Event Type</FormLabel>
                        <Select onValueChange={field.onChange} defaultValue={field.value}>
                          <FormControl><SelectTrigger><SelectValue placeholder="Select an event type" /></SelectTrigger></FormControl>
                          <SelectContent>
                            <SelectItem value="Gala / Red Carpet">Gala / Red Carpet</SelectItem>
                            <SelectItem value="Business Meeting">Business Meeting</SelectItem>
                            <SelectItem value="Airport Transfer">Airport Transfer</SelectItem>
                            <SelectItem value="Personal / Family Outing">Personal / Family Outing</SelectItem>
                            <SelectItem value="Other">Other</SelectItem>
                          </SelectContent>
                        </Select>
                        <FormMessage />
                      </FormItem>
                    )} />
                    <FormField control={form.control} name="eventDetails.locationSecurity" render={({ field }) => (
                        <FormItem>
                            <FormLabel>Location Security Level</FormLabel>
                            <FormControl><Textarea placeholder="e.g., High-security zone, public space with open access" {...field} /></FormControl>
                            <FormMessage />
                        </FormItem>
                    )} />
                  </CardContent>
                </Card>
                
                <Button type="submit" disabled={isLoading} className="w-full">
                  {isLoading ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : <Send className="mr-2 h-4 w-4" />}
                  Get AI Suggestion
                </Button>
              </form>
            </Form>
          </div>
          <div className="h-full sticky top-24">
            <Card className="h-full min-h-[400px] flex flex-col items-center justify-center bg-card/50 border-dashed">
              <CardHeader className="text-center">
                <CardTitle className="flex items-center justify-center gap-2 font-headline text-2xl">
                    <Bot className="w-8 h-8 text-primary" />
                    AI Recommendation
                </CardTitle>
              </CardHeader>
              <CardContent className="w-full px-6 text-center">
                {isLoading && (
                  <div className="flex flex-col items-center gap-4">
                    <Loader2 className="w-10 h-10 text-primary animate-spin" />
                    <p className="text-muted-foreground">Generating your personalized convoy...</p>
                  </div>
                )}
                {error && (
                  <Alert variant="destructive">
                    <AlertTitle>Error</AlertTitle>
                    <AlertDescription>{error}</AlertDescription>
                  </Alert>
                )}
                {suggestion && (
                  <div className="text-left space-y-4 animate-in fade-in-50 duration-500">
                    <div>
                      <h4 className="font-semibold text-lg">Suggested Vehicles:</h4>
                      <ul className="list-disc list-inside text-muted-foreground">
                        {suggestion.suggestedVehicles.map((v, i) => <li key={i}>{v}</li>)}
                      </ul>
                    </div>
                    <div>
                      <h4 className="font-semibold text-lg">Security Escorts:</h4>
                      <p className="text-muted-foreground">{suggestion.suggestedEscorts} escort(s) recommended.</p>
                    </div>
                    <div>
                      <h4 className="font-semibold text-lg">Configuration Notes:</h4>
                      <p className="text-muted-foreground whitespace-pre-wrap">{suggestion.configurationNotes}</p>
                    </div>
                    <Button className="w-full mt-4">Book This Configuration</Button>
                  </div>
                )}
                {!isLoading && !suggestion && !error && (
                  <p className="text-muted-foreground">Your recommended convoy will appear here.</p>
                )}
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </section>
  );
}
