import { ApplicationArea } from '@/app/products/vedansh/components/application-carousel'

export const applicationAreas: ApplicationArea[] = [
  {
    id: 'agriculture',
    title: 'Agriculture',
    description: 'Border security is a complicated problem. With many borders stretching for hundreds of miles, the task of monitoring these boundaries could require enormous human resources. Obstacles like fences or walls are only as good as the assets watching them. In short, borders are vulnerable locations.',
    image: '/images/industries/agriculture.png',
    category: 'Precision Agriculture'
  },
  {
    id: 'railways',
    title: 'Railways',
    description: 'Railway infrastructure monitoring requires constant vigilance. Our drones provide comprehensive surveillance of tracks, bridges, and stations, ensuring safety and efficiency in railway operations across vast networks.',
    image: '/images/industries/railways.png',
    category: 'Infrastructure Monitoring'
  },
  {
    id: 'construction',
    title: 'Construction',
    description: 'Construction site monitoring and progress tracking becomes seamless with aerial surveillance. Monitor site safety, track progress, and ensure compliance with project specifications from a bird\'s eye view.',
    image: '/images/industries/construction.png',
    category: 'Site Monitoring'
  },
  {
    id: 'energy',
    title: 'Energy',
    description: 'Energy infrastructure requires regular inspection and maintenance. Our drones enable efficient monitoring of power lines, wind farms, and solar installations, reducing downtime and improving safety.',
    image: '/images/industries/energy.png',
    category: 'Infrastructure Inspection'
  },
  {
    id: 'environmental',
    title: 'Environmental',
    description: 'Environmental monitoring and assessment capabilities help track ecological changes, monitor wildlife, and assess environmental impact of various activities through comprehensive aerial data collection.',
    image: '/images/services/environmental-monitoring.png',
    category: 'Environmental Assessment'
  }
]

export const getApplicationById = (id: string): ApplicationArea | undefined => {
  return applicationAreas.find(app => app.id === id)
}

export const getApplicationsByCategory = (category: string): ApplicationArea[] => {
  return applicationAreas.filter(app => app.category === category)
}
