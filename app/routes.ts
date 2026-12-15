import { type RouteConfig, index, route } from '@react-router/dev/routes';

export default [
  index('routes/home.tsx'),
  route('business-cloud', 'routes/business-cloud.tsx'),
  route('business-cloud/early-access', 'routes/early-access.tsx'),
  route('pricing', 'routes/pricing.tsx'),
  route('platform', 'routes/platform.tsx'),
  route('solutions', 'routes/solutions.tsx'),
  route('solutions/:slug', 'routes/solution.tsx'),
  route('industries', 'routes/industries.tsx'),
  route('insights', 'routes/insights.tsx'),
  route('insights/:slug', 'routes/insight.tsx'),
  route('about', 'routes/about.tsx'),
  route('contact', 'routes/contact.tsx'),
  route('assessment', 'routes/assessment.tsx'),
  route('privacy', 'routes/privacy.tsx'),
  route('terms', 'routes/terms.tsx'),
  route('*', 'routes/not-found.tsx'),
] satisfies RouteConfig;
