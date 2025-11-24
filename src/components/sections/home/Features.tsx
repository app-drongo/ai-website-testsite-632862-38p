'use client';

import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Zap, Shield, Rocket, Users, Globe, BarChart3 } from 'lucide-react';
import { useSmartNavigation } from '@/hooks/useSmartNavigation';

const DEFAULT_FEATURES = {
  sectionTitle: 'Why Choose TestSite?',
  sectionSubtitle:
    'Powerful features designed to enhance your productivity and simplify your workflow',
  ctaText: 'Get Started Today',
  ctaHref: '/signup',
  features: [
    {
      id: 'lightning-fast',
      icon: 'Zap',
      title: 'Lightning Fast Performance',
      description:
        'Experience blazing-fast load times and seamless interactions with our optimized infrastructure.',
      badge: 'Performance',
    },
    {
      id: 'enterprise-security',
      icon: 'Shield',
      title: 'Enterprise-Grade Security',
      description:
        'Your data is protected with bank-level encryption and advanced security protocols.',
      badge: 'Security',
    },
    {
      id: 'rapid-deployment',
      icon: 'Rocket',
      title: 'Rapid Deployment',
      description:
        'Deploy your projects in minutes, not hours. Our streamlined process gets you up and running instantly.',
      badge: 'Deployment',
    },
    {
      id: 'team-collaboration',
      icon: 'Users',
      title: 'Team Collaboration',
      description:
        'Work seamlessly with your team using real-time collaboration tools and shared workspaces.',
      badge: 'Teamwork',
    },
    {
      id: 'global-scale',
      icon: 'Globe',
      title: 'Global Scale',
      description:
        'Reach users worldwide with our global CDN and multi-region infrastructure support.',
      badge: 'Scale',
    },
    {
      id: 'advanced-analytics',
      icon: 'BarChart3',
      title: 'Advanced Analytics',
      description:
        'Make data-driven decisions with comprehensive analytics and real-time performance insights.',
      badge: 'Analytics',
    },
  ],
} as const;

type FeaturesProps = Partial<typeof DEFAULT_FEATURES>;

export default function Features(props: FeaturesProps) {
  const config = { ...DEFAULT_FEATURES, ...props };
  const navigate = useSmartNavigation();

  const getIcon = (iconName: string) => {
    const icons = {
      Zap,
      Shield,
      Rocket,
      Users,
      Globe,
      BarChart3,
    };
    const IconComponent = icons[iconName as keyof typeof icons] || Zap;
    return <IconComponent className="h-8 w-8" />;
  };

  const handleCTAClick = () => {
    navigate(config.ctaHref);
  };

  return (
    <section id="features" className="bg-background text-foreground py-20 lg:py-32">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16 lg:mb-20">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-6">
            <span data-editable="sectionTitle">{config.sectionTitle}</span>
          </h2>
          <p className="text-lg sm:text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
            <span data-editable="sectionSubtitle">{config.sectionSubtitle}</span>
          </p>
        </div>

        {/* Features Grid */}
        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3 mb-16">
          {config.features.map((feature, idx) => (
            <Card
              key={feature.id}
              className="bg-card text-card-foreground border-border hover:bg-accent/5 transition-all duration-300 hover:shadow-lg hover:-translate-y-1 group"
            >
              <CardContent className="p-8">
                {/* Icon and Badge */}
                <div className="flex items-center justify-between mb-6">
                  <div className="bg-primary/10 text-primary p-3 rounded-lg group-hover:bg-primary group-hover:text-primary-foreground transition-all duration-300">
                    {getIcon(feature.icon)}
                  </div>
                  <Badge variant="secondary" className="bg-secondary text-secondary-foreground">
                    <span data-editable={`features[${idx}].badge`}>{feature.badge}</span>
                  </Badge>
                </div>

                {/* Content */}
                <h3 className="text-xl font-semibold mb-4 group-hover:text-primary transition-colors duration-300">
                  <span data-editable={`features[${idx}].title`}>{feature.title}</span>
                </h3>
                <p className="text-muted-foreground leading-relaxed">
                  <span data-editable={`features[${idx}].description`}>{feature.description}</span>
                </p>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* CTA Section */}
        <div className="text-center">
          <div className="bg-gradient-to-r from-primary/10 via-accent/10 to-secondary/10 rounded-2xl p-8 lg:p-12 border border-border">
            <h3 className="text-2xl lg:text-3xl font-bold mb-4">
              Ready to transform your workflow?
            </h3>
            <p className="text-muted-foreground mb-8 max-w-2xl mx-auto">
              Join thousands of teams already using TestSite to build better products faster.
            </p>
            <Button
              size="lg"
              onClick={handleCTAClick}
              data-editable-href="ctaHref"
              data-href={config.ctaHref}
              className="bg-primary text-primary-foreground hover:bg-primary/90 px-8 py-3 text-lg font-semibold transition-all duration-300 hover:shadow-lg hover:scale-105"
            >
              <span data-editable="ctaText">{config.ctaText}</span>
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
