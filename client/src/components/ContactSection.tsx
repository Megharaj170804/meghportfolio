import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { useForm } from 'react-hook-form';
import { z } from 'zod';
import { zodResolver } from '@hookform/resolvers/zod';
import {
  Loader2,
  Send,
} from 'lucide-react';
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Button } from '@/components/ui/button';
import { useToast } from '@/hooks/use-toast';
import SectionHeader from '@/components/SectionHeader';
import InteractivePhone from '@/components/gta/InteractivePhone';
import { GTA_TIMING } from '@/data/gtaConfig';
import { CONTACT_TOPICS, PROFILE } from '@/data/portfolioData';
import { playGtaSound } from '@/lib/gtaSound';

interface ContactSectionProps {
  onMessageSent?: () => void;
}

const MIN_NAME_LENGTH = 2;
const MIN_SUBJECT_LENGTH = 5;
const MIN_MESSAGE_LENGTH = 10;

const contactFormSchema = z.object({
  name: z
    .string()
    .min(MIN_NAME_LENGTH, { message: `Name must be at least ${MIN_NAME_LENGTH} characters.` }),
  email: z.string().email({ message: 'Please enter a valid email address.' }),
  subject: z
    .string()
    .min(MIN_SUBJECT_LENGTH, { message: `Subject must be at least ${MIN_SUBJECT_LENGTH} characters.` }),
  message: z
    .string()
    .min(MIN_MESSAGE_LENGTH, { message: `Message must be at least ${MIN_MESSAGE_LENGTH} characters.` }),
});

type ContactFormValues = z.infer<typeof contactFormSchema>;

const ContactSection: React.FC<ContactSectionProps> = ({ onMessageSent }) => {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [copiedField, setCopiedField] = useState<'email' | 'phone' | null>(null);
  const { toast } = useToast();

  const form = useForm<ContactFormValues>({
    resolver: zodResolver(contactFormSchema),
    defaultValues: {
      name: '',
      email: '',
      subject: '',
      message: '',
    },
  });

  const handleCopyValue = async (field: 'email' | 'phone', value: string, label: string) => {
    try {
      await navigator.clipboard.writeText(value);
      playGtaSound('cash');
      setCopiedField(field);
      toast({
        title: `${label} copied`,
        description: value,
      });
      window.setTimeout(() => setCopiedField(null), GTA_TIMING.copyResetMs);
    } catch {
      toast({
        title: 'Clipboard unavailable',
        description: value,
      });
    }
  };

  const applyTopicPrefix = (prefix: string) => {
    playGtaSound('click');
    const current = form.getValues('subject').trim();
    const cleaned = CONTACT_TOPICS.reduce(
      (acc, topic) => (acc.startsWith(topic.subjectPrefix) ? acc.slice(topic.subjectPrefix.length) : acc),
      current,
    );
    form.setValue('subject', `${prefix}${cleaned}`, { shouldValidate: false });
  };

  const onSubmit = async (data: ContactFormValues) => {
    setIsSubmitting(true);

    try {
      const accessKey = (import.meta.env.VITE_WEB3FORMS_ACCESS_KEY as string | undefined)?.trim();
      if (!accessKey) {
        toast({
          title: 'Contact form not configured',
          description: 'Please add VITE_WEB3FORMS_ACCESS_KEY to your environment.',
          variant: 'destructive',
        });
        return;
      }

      const response = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({
          access_key: accessKey,
          subject: data.subject,
          name: data.name,
          email: data.email,
          message: data.message,
          from_name: data.name,
          replyto: data.email,
        }),
      });

      const result = await response.json();

      if (response.ok && result.success) {
        playGtaSound('missionPassed');
        onMessageSent?.();
        toast({
          title: 'Mission Passed · Respect +',
          description: "Thanks for reaching out—I'll reply as soon as possible.",
        });
        form.reset();
      } else {
        toast({
          title: 'Failed to send',
          description: result.message || 'Please try again or email me directly.',
          variant: 'destructive',
        });
      }
    } catch {
      toast({
        title: 'Network error',
        description: 'Unable to send right now. You can reach me directly via email.',
        variant: 'destructive',
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section id="contact" className="py-20 sm:py-24 relative">
      <div className="section-shell">
        <SectionHeader
          index="06"
          eyebrow="In-Game Phone"
          title="Let’s build something meaningful"
          description="Open to impactful engineering collaborations, product discussions, and full-stack software opportunities."
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left: Interactive vOS Smartphone (opens on Contacts view by default) */}
          <motion.div
            className="lg:col-span-5 flex justify-center lg:justify-start"
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-40px' }}
            transition={{ duration: 0.4 }}
          >
            <InteractivePhone
              onCopyValue={handleCopyValue}
              copiedField={copiedField}
            />
          </motion.div>

          {/* Right: Contact Form */}
          <motion.div
            className="lg:col-span-7 gta-card p-4 sm:p-6 lg:p-8 border-t-4 border-t-vice-gold"
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-40px' }}
            transition={{ duration: 0.4, delay: 0.08 }}
          >
            <div className="mb-6">
              <div className="text-xs font-mono uppercase tracking-widest text-vice-gold mb-2.5">
                Quick Mission Topic
              </div>
              <div className="flex flex-wrap gap-2">
                {CONTACT_TOPICS.map((topic) => (
                  <button
                    key={topic.label}
                    type="button"
                    onClick={() => applyTopicPrefix(topic.subjectPrefix)}
                    className="px-3 py-1.5 bg-black/70 border border-white/20 text-xs font-mono uppercase text-white/80 hover:text-vice-gold hover:border-vice-gold transition-colors"
                  >
                    {topic.label}
                  </button>
                ))}
              </div>
            </div>

            <Form {...form}>
              <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-5">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <FormField
                    control={form.control}
                    name="name"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel className="text-xs font-mono uppercase tracking-wider text-vice-cyan">
                          Name
                        </FormLabel>
                        <FormControl>
                          <Input
                            {...field}
                            className="bg-black/70 border-white/25 rounded-none h-11 text-white placeholder:text-white/40 focus-visible:ring-vice-pink"
                            placeholder="Your name"
                          />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />

                  <FormField
                    control={form.control}
                    name="email"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel className="text-xs font-mono uppercase tracking-wider text-vice-cyan">
                          Email
                        </FormLabel>
                        <FormControl>
                          <Input
                            {...field}
                            type="email"
                            className="bg-black/70 border-white/25 rounded-none h-11 text-white placeholder:text-white/40 focus-visible:ring-vice-pink"
                            placeholder="you@company.com"
                          />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                </div>

                <FormField
                  control={form.control}
                  name="subject"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel className="text-xs font-mono uppercase tracking-wider text-vice-cyan">
                        Subject
                      </FormLabel>
                      <FormControl>
                        <Input
                          {...field}
                          className="bg-black/70 border-white/25 rounded-none h-11 text-white placeholder:text-white/40 focus-visible:ring-vice-pink"
                          placeholder="What would you like to discuss?"
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <FormField
                  control={form.control}
                  name="message"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel className="text-xs font-mono uppercase tracking-wider text-vice-cyan">
                        Message
                      </FormLabel>
                      <FormControl>
                        <Textarea
                          {...field}
                          rows={5}
                          className="bg-black/70 border-white/25 rounded-none resize-none text-white placeholder:text-white/40 focus-visible:ring-vice-pink"
                          placeholder="Share context, timeline, or project details..."
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <Button
                  type="submit"
                  disabled={isSubmitting}
                  size="lg"
                  className="w-full sm:w-auto rounded-none border-2 border-black bg-vice-gold text-black hover:bg-vice-orange font-display text-xl uppercase tracking-wider px-8 h-12 shadow-[4px_4px_0_#000]"
                >
                  {isSubmitting ? (
                    <>
                      <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                      Sending...
                    </>
                  ) : (
                    <>
                      <Send className="mr-2 h-4 w-4" />
                      Send Message
                    </>
                  )}
                </Button>
              </form>
            </Form>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default ContactSection;
